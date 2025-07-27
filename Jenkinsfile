pipeline{
    agent any 

//Tesing Comment Initial
//Webhook Test
    tools{
        nodejs 'NodeJS_24.4.1'
    }
    stages{
        stage('VM NodeJS Version') {
            steps {
                sh '''
                node -v
                npm -v
                '''
            }
        }
        
    }
}