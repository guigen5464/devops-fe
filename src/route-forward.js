import {router} from './main';

export function redirectToHome() {
    router.push({name: 'homePage'})
}

export function redirectToPipeline() {
    router.push({name: 'pipelinePage'})
}

