import {getCities} from "../utils/data/city.js";
import {AutoComplete} from 'antd';
import { Input } from 'antd';

const Search = ({ value, onChange }) => {
    const transformOptions = () => {
        let cities = getCities();

        return cities.map((city) => {
            return {
                value: city,
            }
        });
    }


    return (
        <AutoComplete
            value={value}
            onChange={onChange}
            style={{
                width: "100%",
            }}
            options={transformOptions()}
            filterOption={(input, option) => {
                return option.value.startsWith(input);
            }}

        >
            <Input.Search size="large" enterButton placeholder="Enter city..." />
        </AutoComplete>
    )
};

export default Search;