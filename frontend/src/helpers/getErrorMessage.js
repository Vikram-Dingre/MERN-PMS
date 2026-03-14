
function getErrorMessage(err){
    return err?.response?.message || err?.message
}

export default getErrorMessage;