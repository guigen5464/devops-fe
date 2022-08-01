import moment from "moment";

export default function formatDate(timestampVal) {
    return moment(timestampVal).format('yyyy-MM-DD HH:mm:ss')
}

