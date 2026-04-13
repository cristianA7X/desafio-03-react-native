import { Image, StyleSheet, View } from 'react-native';

const IMAGENES =
{
  fondo: require('@/assets/images/splash-icon.png'),
  primera: require('@/assets/images/android-icon-foreground.png'),
  segunda: require('@/assets/images/icon.png'),
  tercera: require('@/assets/images/react-logo.png')
}

export default function HomeScreen() {
  return (
    <View style={styles.fondo}>
      <Image source={IMAGENES.fondo} style={styles.imagenFondo} resizeMode='cover'/>

      {/*PRIMER CONTENEDOR:*/}
      <View style={styles.contenedor1}>
        <View style={styles.miniContenedor}>
          <Image source={IMAGENES.primera} style={styles.imagen1} resizeMode='contain'/>
        </View>
      </View>

      {/*SEGUNDO CONTENEDOR:*/}
      <View style={styles.contenedor2}>
        <Image source={IMAGENES.segunda} style={styles.imagen2} resizeMode='cover'/>
      </View>

      {/*TERCER CONTENEDOR*/}
      <View style={styles.contenedor3}>
        <Image source={IMAGENES.tercera} style={styles.imagen3} resizeMode='stretch'/>
      </View>

    </View>
  )
};

const styles = StyleSheet.create(
  {
    //Imagen de fondo y fondo naranja
    fondo:
    {
      flex:1,
      backgroundColor: 'orange',
      alignItems: 'center',
      justifyContent: 'center'
    },
    imagenFondo:
    {
      width: '100%',
      height:'100%',
      position: 'absolute'
    },
    //Primer contenedor con su respectiva imagen
    contenedor1:
    {
      width:'90%',
      height: '25%',
      backgroundColor:'white',
      borderLeftWidth: 4,
      borderRightWidth: 4,
      borderColor: 'red',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 15
    },
    //Contenedor interno de la primera imagen ya que esta es un png sin fondo
    miniContenedor:
    {
      backgroundColor: 'white',
      width: 180,
      height: 180,
      justifyContent:'center',
      alignItems: 'center',
      borderRadius: 20,
      borderWidth: 1,
      borderColor: 'orange'
    },
    imagen1: 
    {
      width: '80%',
      height: '80%',
    },
    //Segundo contenedor 
    contenedor2:
    {
      width: '90%',
      height: '25%',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 20,
      borderWidth: 4,
      borderColor: 'red',
      marginTop: 20,
      marginBottom:15,
      overflow: 'hidden'
    },
    imagen2:
    {
      width: '100%',
      height: '100%'
    },
    //Tercer contenedor
    contenedor3:
    {
      width: '90%',
      height: '25%', 
      backgroundColor: 'white',
      justifyContent: 'center',
      alignItems: 'center',
      borderTopWidth: 4,    
      borderBottomWidth: 4, 
      borderColor: 'red',
      marginTop: 20
    },
    imagen3:
    {
      width: '100%',
      height: '100%'
    }
  });
