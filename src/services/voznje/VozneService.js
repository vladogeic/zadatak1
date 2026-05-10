import { voznje } from "./VoznePodaci";

// 1/4 Read od CRUD
async function get(){
    return {data: voznje}
}

export default{
    get
}
