pipeline {
    agent any
    tools {
        nodejs 'nodeJS-22-6-0'
    }
    environment {
        MONGO_URI = "mongodb+srv://supercluster.d83jj.mongodb.net/superData"
    }
    stages {
        stage('VM Node Version') {
            steps {
                sh '''
                    node -v
                    npm -v
                    echo "Test115"
                '''
            }
        }
        stage('Installing Dependencies') {
            steps {
                sh 'npm install --no-audit'
            }
        }
        // New stage to clean stale Dependency-Check lock file before scanning
        stage('Prepare Dependency-Check') {
            steps {
                script {
                    def lockFile = '/var/lib/jenkins/tools/org.jenkinsci.plugins.DependencyCheck.tools.DependencyCheckInstallation/Dependency-Check/data/odc.update.lock'
                    if (fileExists(lockFile)) {
                        sh "rm -f ${lockFile}"
                        echo "Removed stale Dependency-Check lock file"
                    } else {
                        echo "No stale Dependency-Check lock file found"
                    }
                }
            }
        }
        stage('Dependency Scanning') {
            parallel {
                /*
                stage('NPM Dependency Audit') {
                    steps {
                        sh '''
                            npm audit --audit-level=critical
                            echo $?
                        '''
                    }
                }
                stage('OWASP Dependency Check') {
                    steps {
                        // Locking this step to prevent concurrent runs accessing the same dependency check database
                        lock(resource: 'dependency-check-db') {
                            withCredentials([string(credentialsId: 'jenkins-nvd-api-key', variable: 'NVD_API_KEY')]) {
                                dependencyCheck additionalArguments: """
                                    --scan './'
                                    --out './'
                                    --format 'ALL'
                                    --prettyPrint
                                    --nvdApiKey ${NVD_API_KEY}
                                """, odcInstallation: 'Dependency-Check'
                                dependencyCheckPublisher failedTotalCritical: 1, pattern: 'dependency-check-report.xml', stopBuild: true
                                publishHTML([
                                    allowMissing: true, alwaysLinkToLastBuild: true, icon: '', keepAll: true,
                                    reportDir: './', reportFiles: 'dependency-check-jenkins.html',
                                    reportName: 'HTML Report', reportTitles: '', useWrapperFileDirectly: true
                                ])
                                junit allowEmptyResults: true, stdioRetention: 'ALL',
                                      testResults: 'dependency-check-junit.xml'
                            }
                        }
                    }
                }
                */
            }
        }
        stage('Unit Testing') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'mongoose-cred', passwordVariable: 'MONGO_PASSWORD', usernameVariable: 'MONGO_USERNAME')]) {
                    sh 'npm test'
                    junit allowEmptyResults: true, stdioRetention: 'ALL', testResults: 'test-results.xml'
                }
            }
        }
        stage('Code Coverage') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'mongoose-cred', passwordVariable: 'MONGO_PASSWORD', usernameVariable: 'MONGO_USERNAME')]) {
                    sh 'npm run coevra'
                }
            }
        }
    }
}
