pipeline {
    agent any
    tools {
        nodejs 'nodeJS-22-6-0'
    }
    environment {
        MONGO_URI = "mongodb+srv://supercluster.d83jj.mongodb.net/superData"
    }
    stages {
        // ... earlier stages ...
        stage('Dependency Scanning') {
            parallel {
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
        }
        // ... remaining stages ...
    }
}
