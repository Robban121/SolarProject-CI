pipeline{
    agent any 
    //First commit after automated push
    tools{
        nodejs 'NodeJS_24.4.1'
    }
    stages{
        stage('VM NodeJS Version') {
            steps {
                sh '''
                node -v
                npm -v
                echo "Webhook feature branch"
                '''
            }
        }
        
    }
}