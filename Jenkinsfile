pipeline{
    agent any 
//Testing123
//added comment to trigger pipeline
//added second comment to trigger the commit again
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