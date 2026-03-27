

import { searchbarStyles } from "@/styles/searchbar.styles";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View, } from "react-native";


interface SearchBarProps {

    onSearch:(cityName: string) => void;
    loading?: boolean;
}


export default function SearchBar({ onSearch, loading = false }:SearchBarProps){

    const [searchText, setSearchText] = useState('')

    const handleSearch = () => {

        onSearch(searchText)


    }

    return(

        <View style={searchbarStyles.conatiner}>

            <View style={searchbarStyles.inputContainer}>

                <TextInput
                value={searchText}
                onChangeText={setSearchText}
                placeholder="Digite ume cidade..."
                placeholderTextColor="#999"
                autoCapitalize="words"
                autoCorrect={false}
                editable={!loading}
                returnKeyType="search"
                onSubmitEditing={handleSearch} style={searchbarStyles.input}
                
                />

                <TouchableOpacity onPress={handleSearch} disabled={loading} style={searchbarStyles.button}>

                    <Text style={searchbarStyles.buttonText}>{loading ? 'Buscando...' : 'Buscar'}</Text>

                </TouchableOpacity>


            </View>


        </View>
    )


}