pipeline{
    agent any 
    // Clean up to test all events trigger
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