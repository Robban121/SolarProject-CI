pipeline{
    agent any 

//added comment to trigger pipeline
//added second comment to trigger the commit again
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