//exercice 8
const wait = ms => new Promise(res => setTimeout(res, ms));
console.log("debut");
wait(2000).then(() => {
        console.log("fin");
    });
//exercice 9
import fetch from 'node-fetch';
async function recupererpost() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const posts = await response.json();
        console.log(`${posts.length} post rec`);
        console.log("\n 5premiers post");
        posts.slice(0, 5).forEach((post, index) => {
            console.log(`${index + 1}. ${post.title}`);
        });
    } catch (erreur) {
        console.error("erreur:", erreur.message);
    }
}
recupererpost();