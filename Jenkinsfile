pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    environment {
        CI = 'true'
        UI_BASE_URL = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
        HEADLESS = 'true'
        TEST_ENV = 'qa'

        // Jenkins credentials IDs
        TEST_USERNAME = credentials('TEST_USERNAME')
        TEST_PASSWORD = credentials('TEST_PASSWORD')
    }

    stages {

        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Check Environment') {
            steps {
                sh '''
                    echo "Checking Jenkins environment..."
                    node --version
                    npm --version
                    npx playwright --version
                    echo "Operating System:"
                    uname -a
                '''
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Install Playwright Browser') {
            steps {
                sh 'npx playwright install chromium'
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                sh '''
                    echo "Running Playwright UI tests..."

                    npm run test --project=chromium
                '''
            }
        }
    }

    post {
    always {
        script {
            if (fileExists('test-results/results.xml')) {
                junit(
                    allowEmptyResults: true,
                    testResults: 'test-results/results.xml'
                )
            } else {
                echo 'JUnit XML report was not generated.'
            }

            if (fileExists('playwright-report/index.html')) {
                publishHTML(target: [
                    reportDir: 'playwright-report',
                    reportFiles: 'index.html',
                    reportName: 'Playwright HTML Report',
                    alwaysLinkToLastBuild: true,
                    keepAll: true,
                    allowMissing: true
                ])
            } else {
                echo 'Playwright HTML report was not generated.'
            }

            archiveArtifacts(
                artifacts: 'playwright-report/**, test-results/**',
                allowEmptyArchive: true
            )
        }
    }

    success {
        echo 'Playwright tests executed successfully!'
    }

    failure {
        echo 'Playwright tests execution failed!'
    }
}
}