const USC = {

    async get(code){

        const response = await fetch("usc.txt");
        const text = await response.text();

        const lines = text.split("\n");

        for(const line of lines){

            if(!line.includes("="))
                continue;

            const [usc, url] =
                line.trim().split("=");

            if(
                usc.toUpperCase() ===
                code.toUpperCase()
            ){
                return url;
            }
        }

        return null;
    },

    async open(code){

        const url =
            await this.get(code);

        if(url){
            window.location.href =
                url;
        }

        return url;
    }

};
