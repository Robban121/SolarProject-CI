pipeline {
    agent any
    tools {
        nodejs 'nodeJS-22-6-0'
    }
    stages {
        stage('VM Node Version') {
            steps {
                sh '''
                    node -v
                    npm -v
                    echo "Test12"
                '''
            }
        }
        stage('Installing Dependencies') {
            steps {
                sh 'npm install --no-audit'
              }
         }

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
                    dependencyCheck additionalArguments: '''
                        --scan './'
                        --out './'
                        --format 'ALL'
                        --prettyPrint
                    ''', odcInstallation: 'Dependency-Check'

                    dependencyCheckPublisher failedTotalCritical: 1, pattern: 'dependency-check-report.xml', stopBuild: true
               
                    publishHTML([allowMissing: true, alwaysLinkToLastBuild: true, icon: '', keepAll: true, reportDir: './', reportFiles: 'dependency-check-jenkins.html', reportName: 'HTML Report', reportTitles: '', useWrapperFileDirectly: true])
                                     
                    junit allowEmptyResults: true, stdioRetention: 'ALL', testResults: 'dependency-check-junit.xml'
                }
            }
        }
    }
            stage('Unit Testing') {
                steps {
                    sh 'npm test'
                    }
                }
        }
 }