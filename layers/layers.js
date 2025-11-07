var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Local_museum_1 = new ol.format.GeoJSON();
var features_Local_museum_1 = format_Local_museum_1.readFeatures(json_Local_museum_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Local_museum_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Local_museum_1.addFeatures(features_Local_museum_1);
var lyr_Local_museum_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Local_museum_1, 
                style: style_Local_museum_1,
                popuplayertitle: 'Local_museum',
                interactive: true,
                title: '<img src="styles/legend/Local_museum_1.png" /> Local_museum'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Local_museum_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Local_museum_1];
lyr_Local_museum_1.set('fieldAliases', {'id_local': 'id_local', 'name': 'name', 'dcode': 'dcode', 'address': 'address', 'tel': 'tel', });
lyr_Local_museum_1.set('fieldImages', {'id_local': '', 'name': '', 'dcode': '', 'address': '', 'tel': '', });
lyr_Local_museum_1.set('fieldLabels', {'id_local': 'no label', 'name': 'no label', 'dcode': 'no label', 'address': 'no label', 'tel': 'no label', });
lyr_Local_museum_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});