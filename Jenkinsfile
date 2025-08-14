pipeline {
    agent any
    tools {
        nodejs 'nodeJS-22-6-0'
        }
    environment {
        MONGO_URI = "mongodb://superuser:superpassword@localhost:27017/superData"
        }


    stages {
        stage('VM Node Version') {
            steps {
                sh '''
                    node -v
                    npm -v
                    echo "Test75"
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
                      --scan ./
                      --out ./
                      --format 'ALL'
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

        
        /*    stage('OWASP Dependency Check') {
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
    }*/
            stage('Unit Testing') {
                steps {
                    withCredentials([usernamePassword(credentialsId: 'mongoose-cred', passwordVariable: 'MONGO_PASSWORD', usernameVariable: 'MONGO_USERNAME')]){
                    
                    sh 'npm test'
                    }
                    junit allowEmptyResults: true, stdioRetention: 'ALL', testResults: 'test-results.xml'
                    
                }                 
            }
        }
}
 