pipeline{
    agent any 
    // Comment added on 28th July to check webhook
    // Changed webhook URL from Gitea to Github
    tools{
        nodejs 'NodeJS_24.4.1'
    }
    stages{
        stage('VM NodeJS Version') {
            steps {
                sh '''
                node -v
                npm -v
                echo "Webhook Pipeline Trigger"
                '''
            }
        }
        
    }
}