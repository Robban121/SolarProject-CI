pipeline {
    agent any

    tools {
        nodejs 'nodeJS-22-6-0'
    }

    environment {
        // Match server.js DB name
        MONGO_URI = "mongodb://localhost:27017/solarSystem"
        PORT = "3000"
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

        stage('Installing Dependencies') {
            steps {
                sh 'npm install --no-audit'
            }
        }

        stage('Start MongoDB') {
            steps {
                sh '''
                    echo "Starting MongoDB service..."
                    sudo systemctl start mongod
                    sleep 3
                    sudo systemctl status mongod --no-pager
                '''
            }
        }

        stage('Seed Database') {
            steps {
                sh '''
                    echo "Seeding the database with planets..."
                    node seed.js
                '''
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
                            reportName: 'Dependency Check HTML Report',
                            reportTitles: '',
                            useWrapperFileDirectly: true
                        ])
                    }
                }
            }
        }

        stage('Unit Testing') {
            steps {
                withEnv([
                    "MONGO_URI=${env.MONGO_URI}",
                    "PORT=${env.PORT}"
                ]) {
                    sh 'npm test'
                }
                junit allowEmptyResults: true, stdioRetention: 'ALL', testResults: 'test-results.xml'
            }
        }
    }

    post {
        always {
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
