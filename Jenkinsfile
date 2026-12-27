pipeline {
  agent any
  stages {
    stage('Install') {
      steps {
        sh 'docker run --rm -u $(id -u):$(id -g) -e HOME=/tmp -v "$WORKSPACE":/app -w /app node:24-alpine npm ci'
      }
    }
    stage('Test') {
      steps {
        sh 'docker run --rm -u $(id -u):$(id -g) -e HOME=/tmp -v "$WORKSPACE":/app -w /app node:24-alpine npm test'
      }
    }
    stage('Build') {
      steps {
        sh 'docker build -t inventory-api:$BUILD_NUMBER .'
      }
    }
    stage('Deploy') {
      steps {
        sh '''
          docker rm -f inventory-api || true
          docker run -d --name inventory-api --restart unless-stopped -p 3000:3000 inventory-api:$BUILD_NUMBER
          curl --fail --retry 10 --retry-delay 2 --retry-all-errors http://localhost:3000/health
        '''
      }
    }
  }
}
