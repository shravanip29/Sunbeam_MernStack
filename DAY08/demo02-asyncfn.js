// async fn -- fn whose execution make take longer time (may need to wait for some work)
//  if async fn waits, the calling program will not wait for its completion.


async function getMessage() {
    console.log("getMessage() started");

    // await operation -- block the current execution until the task is completed
    await new Promise(resolve => setTimeout(resolve, 5000))

    console.log("getMessage() ended");
}

console.log("App started");

getMessage();

console.log("App ended");