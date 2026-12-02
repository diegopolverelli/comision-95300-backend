// Proveedor de email simulado (tarda en responder, como uno real)
export const emailProvider = {
    send: async (to, message) => {
        await new Promise((resolve) => setTimeout(resolve, 500))
        console.log('[email] ' + to + ': ' + message)
    }
}
