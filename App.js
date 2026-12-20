import React from 'react';
import {View,Text,Button,Animated,NativeModules,TextInput} from 'react-native';
const model = require('./model');
export default function App(){
  const [items,set]=React.useState([]);
  const [label,edit]=React.useState('');
  return <View style={{padding:60}}><TextInput accessibilityLabel="Item" value={label} onChangeText={edit}/>
    <Button title="Pack" onPress={()=>{set(model(items,label));edit('')}}/>
    {items.map(x=><Text key={x}>{x}</Text>)}</View>;
}
