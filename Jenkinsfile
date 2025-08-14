pipeline {
    agent any

    tools {
        nodejs 'nodeJS-22-6-0'
    }

    environment {
        MONGO_URI = "mongodb://localhost:27017/superData"
    }

    stages {
        stage('VM Node Version') {
            steps {
                sh '''
                    echo "Node.js version:"
                    node -v
                    echo "NPM version:"
                    npm -v
                '''
            }
        }

        stage('Start MongoDB (Docker)') {
            steps {
                sh '''
                    echo "Starting MongoDB container..."
                    docker rm -f mongo-ci || true
                    docker run -d --name mongo-ci -p 27017:27017 mongo:6
                    echo "Waiting for MongoDB to be ready..."
                    sleep 5
                '''
            }
        }

        stage('Installing Dependencies') {
            steps {
                sh 'npm install --no-audit'
            }
        }

        stage('Seed Database') {
            steps {
                sh 'node seed.js'
            }
        }

        stage('Dependency Scanning') {
            parallel {
                stage('NPM Dependency Audit') {
                    steps {
                        sh 'npm audit --audit-level=critical || true'
                    }
                }

                stage('OWASP Dependency Check') {
                    steps {
                        dependencyCheck additionalArguments: '''
                            --scan ./
                            --out ./
                            --format ALL
                            --prettyPrint
                        ''', odcInstallation: 'Dependency-Check'

                        dependencyCheckPublisher(
                            failedTotalCritical: 200,
                            failedTotalHigh: 200,
                            failedTotalMedium: 300,
                            failedTotalLow: 400,
                            pattern: 'dependency-check-report.xml',
                            stopBuild: true
                        )

                        junit allowEmptyResults: true, keepProperties: true, testResults: 'dependency-check-junit.xml'

                        publishHTML([
                            allowMissing: true,
                            alwaysLinkToLastBuild: true,
                            keepAll: true,
                            reportDir: './',
                            reportFiles: 'dependency-check-jenkins.html',
                            reportName: 'Dependency Check HTML Report'
                        ])
                    }
                }
            }
        }

        stage('Unit Testing') {
            steps {
                sh 'npm test'
                junit allowEmptyResults: true, stdioRetention: 'ALL', testResults: 'test-results.xml'
            }
        }
    }

    post {
        always {
            echo 'Stopping MongoDB container...'
            sh 'docker stop mongo-ci || true && docker rm mongo-ci || true'
            echo 'Cleaning workspace...'
            cleanWs()
        }
        success {
            echo 'Build succeeded!'
        }
        failure {
            echo 'Build failed!'
        }
    }
}
