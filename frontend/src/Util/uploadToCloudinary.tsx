
export const uploadToCloudinary = async (pics: any) => {
    const cloud_name = "dvpd8pzkl"
    const upload_preset = "Zosh-Bazzar"

    if (pics) {
        const data = new FormData();
        data.append("file", pics);
        data.append("upload_present", upload_preset);
        data.append("cloud_name", cloud_name);

        const response = await fetch("https://api.cloudinary.com/v1_1/dcpesbd8q/upload",
            {
                method: "POST",
                body: data
            }
        )
        const fileDate = await response.json();
        return fileDate.url;
    }
    else {
        console.log("error: pics not found");
    }
}