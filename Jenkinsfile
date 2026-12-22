
pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    environment {
        CI = 'true'
    }

    stages {

        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'node --version'
                sh 'npm --version'
                sh 'npm ci'
                sh 'npx playwright --version'

            }
        }

        stage('Install Playwright Browser') {
            steps {
                sh 'npx playwright install --with-deps chromium'
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                sh 'npx playwright test --project=chromium'
            }
        }
    }

    post {
        always {
            junit allowEmptyResults: true,
                testResults: 'test-results/results.xml'

            publishHTML(target: [
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report',
                alwaysLinkToLastBuild: true,
                keepAll: true,
                allowMissing: true
            ])

            archiveArtifacts artifacts:
                'playwright-report/**, test-results/**',
                allowEmptyArchive: true
        }

        success {
            echo 'Playwright tests executed successfully!'
        }

        failure {
            echo 'Playwright tests execution failed!'
        }
    }
}
