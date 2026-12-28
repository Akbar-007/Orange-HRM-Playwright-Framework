describe('All Suite', () => {

    it('nakri Log in', () => {
        console.log('Nakri Login...')
    })

    it('Test Case 2', () => {
        console.log('Account Logout')
    })

    before('Open Chrome and goto URL', () => {
        console.log('To Open Chrome and navigate URL')
    })

    after('Close Browser', () => {
        console.log('To close the Browser')
    })

    beforeEach('Before Test', () => {
        console.log('Take Screenshot Before it Execution')
    })

    afterEach('After Test', () => {
        console.log('Take Screenshot After it Execution')
    })

})