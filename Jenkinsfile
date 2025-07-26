pipeline{
    agent any 

//added comment to trigger pipeline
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