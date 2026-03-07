import {
  Button,
  Pressable,
  Text, TextInput, TouchableHighlight,
  TouchableOpacity, TouchableWithoutFeedback, View
} from "react-native";

export const MyNewComponent = () => {
  let usersInput = '';
  const onInputChange = (value) => {
    console.log('--> user typed this: ', value);
    usersInput = value
  };

  const onButtonPress = () => {
    console.log('***hey user has clicked the button');
  }

  const onTextPress = () => {
    console.log('***clicked on text');
  }

  return (
    <View>
      <TextInput placeholder="Email ID"
        onChangeText={onInputChange}
        // editable = {false}
        // maxLength={5} sulth

        style={{
          borderWidth: 1,
          borderColor: 'green',
          borderRadius: 4,
          marginBottom: 12,
        }}
      />

      {/* <TextInput placeholder="Email ID" 
      o
        console.log('--> user typed this: ', value);}} /> */}

      <View>
        <Text style={{ fontSize: 18, paddingBottom: 12, fontWeight: "bold" }} onPress={onTextPress}>
          By clicking this you will accepting our terms and conditions
        </Text>
        <Button title="Login" onPress={onButtonPress} />
        <TouchableOpacity
          style={{
            width: '100%',
            backgroundColor: 'green',
            padding: 12,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 12,
            marginBottom: 20,
            marginTop: 20,
          }}
          onPress={onButtonPress}
          activeOpacity={0.8}
        >
          <Text style={{ color: 'white' }}>TouchableOpacity</Text>
        </TouchableOpacity>
        <TouchableHighlight
          style={{
            width: '100%',
            backgroundColor: 'yellow',
            padding: 12,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 12,
            marginBottom: 20,
          }}
          onPress={onButtonPress}
          underlayColor={'blue'}
        >
          <Text style={{ color: 'black' }}>TouchableHighlight</Text>
        </TouchableHighlight>

        <TouchableWithoutFeedback onPress = {onButtonPress}>
          <View
            style={{
              width: '100%',
              backgroundColor: 'red',
              padding: 12,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: 12,
            }}
          >
            <Text style={{ color: 'black' }}>TouchableWithoutFeedback</Text>
          </View>
        </TouchableWithoutFeedback>

        <Pressable
           style={({ pressed }) => ({
            width: '100%',
            backgroundColor: pressed ? '#189546' : 'violet' ,
            padding: 12,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 12,
            marginTop:20,
            // opacity: pressed ? 0.8 : 1
          })}
          onPress={onButtonPress}
          >
            <Text style = {{color:'black'}}>I'm Pressable</Text>
        </Pressable>
      </View>
    </View>
  );
};

// export const MyNewComponent = () => {
//     return(
//         <View>
//             <Button title="I'm Button" onPress={ () => {}}></Button>;
//         </View>
//     );
// };

// red indicator
// warning with yellow