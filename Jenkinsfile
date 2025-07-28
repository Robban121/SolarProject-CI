pipeline{
    agent any 
    // Comment added on 28th July to check webhook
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