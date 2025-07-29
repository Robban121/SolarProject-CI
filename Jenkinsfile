pipeline{
    agent any
    tools{
        nodejs 'NodeJS_24.4.1'
    }
    stages{
        stage('VM NodeJS Version') {
            steps {
                sh '''
                node -v
                npm -v
                echo "Webhook feature branch check log"
                echo "New Testing payload after commit.  "
                echo "Still Test"
                '''
            }
        }
        
    }
}