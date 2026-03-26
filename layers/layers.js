ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:27700").setExtent([427821.859615, 373189.455059, 479970.997284, 410469.098559]);
var wms_layers = [];


        var lyr_Basemap2Noplacelabels_0 = new ol.layer.Tile({
            'title': 'Basemap 2 (No place labels)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });

        var lyr_Basemap1GoogleMaps_1 = new ol.layer.Tile({
            'title': 'Basemap 1 (Google Maps)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=r&x={x}&y={y}&z={z}'
            })
        });
var format_RotherhamElectoralWards_2 = new ol.format.GeoJSON();
var features_RotherhamElectoralWards_2 = format_RotherhamElectoralWards_2.readFeatures(json_RotherhamElectoralWards_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_RotherhamElectoralWards_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RotherhamElectoralWards_2.addFeatures(features_RotherhamElectoralWards_2);
var lyr_RotherhamElectoralWards_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RotherhamElectoralWards_2, 
                style: style_RotherhamElectoralWards_2,
                popuplayertitle: 'Rotherham Electoral Wards',
                interactive: true,
                title: '<img src="styles/legend/RotherhamElectoralWards_2.png" /> Rotherham Electoral Wards'
            });
var format_RotherhamMBCBorder_3 = new ol.format.GeoJSON();
var features_RotherhamMBCBorder_3 = format_RotherhamMBCBorder_3.readFeatures(json_RotherhamMBCBorder_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_RotherhamMBCBorder_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RotherhamMBCBorder_3.addFeatures(features_RotherhamMBCBorder_3);
var lyr_RotherhamMBCBorder_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RotherhamMBCBorder_3, 
                style: style_RotherhamMBCBorder_3,
                popuplayertitle: 'Rotherham MBC Border',
                interactive: false,
                title: '<img src="styles/legend/RotherhamMBCBorder_3.png" /> Rotherham MBC Border'
            });
var format_Wickersley_4 = new ol.format.GeoJSON();
var features_Wickersley_4 = format_Wickersley_4.readFeatures(json_Wickersley_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_Wickersley_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wickersley_4.addFeatures(features_Wickersley_4);
var lyr_Wickersley_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wickersley_4, 
                style: style_Wickersley_4,
                popuplayertitle: 'Wickersley',
                interactive: false,
                title: '<img src="styles/legend/Wickersley_4.png" /> Wickersley'
            });
var format_Wath_5 = new ol.format.GeoJSON();
var features_Wath_5 = format_Wath_5.readFeatures(json_Wath_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_Wath_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wath_5.addFeatures(features_Wath_5);
var lyr_Wath_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wath_5, 
                style: style_Wath_5,
                popuplayertitle: 'Wath',
                interactive: false,
                title: '<img src="styles/legend/Wath_5.png" /> Wath'
            });
var format_Todwick_6 = new ol.format.GeoJSON();
var features_Todwick_6 = format_Todwick_6.readFeatures(json_Todwick_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_Todwick_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Todwick_6.addFeatures(features_Todwick_6);
var lyr_Todwick_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Todwick_6, 
                style: style_Todwick_6,
                popuplayertitle: 'Todwick',
                interactive: false,
                title: '<img src="styles/legend/Todwick_6.png" /> Todwick'
            });
var format_Thurcroft_7 = new ol.format.GeoJSON();
var features_Thurcroft_7 = format_Thurcroft_7.readFeatures(json_Thurcroft_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_Thurcroft_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Thurcroft_7.addFeatures(features_Thurcroft_7);
var lyr_Thurcroft_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Thurcroft_7, 
                style: style_Thurcroft_7,
                popuplayertitle: 'Thurcroft',
                interactive: false,
                title: '<img src="styles/legend/Thurcroft_7.png" /> Thurcroft'
            });
var format_Swinton_8 = new ol.format.GeoJSON();
var features_Swinton_8 = format_Swinton_8.readFeatures(json_Swinton_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_Swinton_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Swinton_8.addFeatures(features_Swinton_8);
var lyr_Swinton_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Swinton_8, 
                style: style_Swinton_8,
                popuplayertitle: 'Swinton',
                interactive: false,
                title: '<img src="styles/legend/Swinton_8.png" /> Swinton'
            });
var format_Swallownest_9 = new ol.format.GeoJSON();
var features_Swallownest_9 = format_Swallownest_9.readFeatures(json_Swallownest_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_Swallownest_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Swallownest_9.addFeatures(features_Swallownest_9);
var lyr_Swallownest_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Swallownest_9, 
                style: style_Swallownest_9,
                popuplayertitle: 'Swallownest',
                interactive: false,
                title: '<img src="styles/legend/Swallownest_9.png" /> Swallownest'
            });
var format_RotherhamTownCentre_10 = new ol.format.GeoJSON();
var features_RotherhamTownCentre_10 = format_RotherhamTownCentre_10.readFeatures(json_RotherhamTownCentre_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_RotherhamTownCentre_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RotherhamTownCentre_10.addFeatures(features_RotherhamTownCentre_10);
var lyr_RotherhamTownCentre_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RotherhamTownCentre_10, 
                style: style_RotherhamTownCentre_10,
                popuplayertitle: 'Rotherham Town Centre',
                interactive: false,
                title: '<img src="styles/legend/RotherhamTownCentre_10.png" /> Rotherham Town Centre'
            });
var format_RawmarshNorthandSouth_11 = new ol.format.GeoJSON();
var features_RawmarshNorthandSouth_11 = format_RawmarshNorthandSouth_11.readFeatures(json_RawmarshNorthandSouth_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_RawmarshNorthandSouth_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RawmarshNorthandSouth_11.addFeatures(features_RawmarshNorthandSouth_11);
var lyr_RawmarshNorthandSouth_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RawmarshNorthandSouth_11, 
                style: style_RawmarshNorthandSouth_11,
                popuplayertitle: 'Rawmarsh (North and South)',
                interactive: false,
                title: '<img src="styles/legend/RawmarshNorthandSouth_11.png" /> Rawmarsh (North and South)'
            });
var format_Parkgate_12 = new ol.format.GeoJSON();
var features_Parkgate_12 = format_Parkgate_12.readFeatures(json_Parkgate_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_Parkgate_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parkgate_12.addFeatures(features_Parkgate_12);
var lyr_Parkgate_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parkgate_12, 
                style: style_Parkgate_12,
                popuplayertitle: 'Parkgate',
                interactive: false,
                title: '<img src="styles/legend/Parkgate_12.png" /> Parkgate'
            });
var format_Maltby_13 = new ol.format.GeoJSON();
var features_Maltby_13 = format_Maltby_13.readFeatures(json_Maltby_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_Maltby_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Maltby_13.addFeatures(features_Maltby_13);
var lyr_Maltby_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Maltby_13, 
                style: style_Maltby_13,
                popuplayertitle: 'Maltby',
                interactive: false,
                title: '<img src="styles/legend/Maltby_13.png" /> Maltby'
            });
var format_Dinnington_14 = new ol.format.GeoJSON();
var features_Dinnington_14 = format_Dinnington_14.readFeatures(json_Dinnington_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_Dinnington_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dinnington_14.addFeatures(features_Dinnington_14);
var lyr_Dinnington_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dinnington_14, 
                style: style_Dinnington_14,
                popuplayertitle: 'Dinnington',
                interactive: false,
                title: '<img src="styles/legend/Dinnington_14.png" /> Dinnington'
            });
var format_Brinsworth_15 = new ol.format.GeoJSON();
var features_Brinsworth_15 = format_Brinsworth_15.readFeatures(json_Brinsworth_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_Brinsworth_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Brinsworth_15.addFeatures(features_Brinsworth_15);
var lyr_Brinsworth_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Brinsworth_15, 
                style: style_Brinsworth_15,
                popuplayertitle: 'Brinsworth',
                interactive: false,
                title: '<img src="styles/legend/Brinsworth_15.png" /> Brinsworth'
            });
var format_Bramley_16 = new ol.format.GeoJSON();
var features_Bramley_16 = format_Bramley_16.readFeatures(json_Bramley_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_Bramley_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bramley_16.addFeatures(features_Bramley_16);
var lyr_Bramley_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bramley_16, 
                style: style_Bramley_16,
                popuplayertitle: 'Bramley',
                interactive: false,
                title: '<img src="styles/legend/Bramley_16.png" /> Bramley'
            });
var format_Aston_17 = new ol.format.GeoJSON();
var features_Aston_17 = format_Aston_17.readFeatures(json_Aston_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_Aston_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Aston_17.addFeatures(features_Aston_17);
var lyr_Aston_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Aston_17, 
                style: style_Aston_17,
                popuplayertitle: 'Aston',
                interactive: false,
                title: '<img src="styles/legend/Aston_17.png" /> Aston'
            });
var format_Aughton_18 = new ol.format.GeoJSON();
var features_Aughton_18 = format_Aughton_18.readFeatures(json_Aughton_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_Aughton_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Aughton_18.addFeatures(features_Aughton_18);
var lyr_Aughton_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Aughton_18, 
                style: style_Aughton_18,
                popuplayertitle: 'Aughton',
                interactive: false,
                title: '<img src="styles/legend/Aughton_18.png" /> Aughton'
            });
var format_Allcommercialbuildings_19 = new ol.format.GeoJSON();
var features_Allcommercialbuildings_19 = format_Allcommercialbuildings_19.readFeatures(json_Allcommercialbuildings_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_Allcommercialbuildings_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Allcommercialbuildings_19.addFeatures(features_Allcommercialbuildings_19);
var lyr_Allcommercialbuildings_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Allcommercialbuildings_19, 
                style: style_Allcommercialbuildings_19,
                popuplayertitle: 'All commercial buildings',
                interactive: true,
                title: '<img src="styles/legend/Allcommercialbuildings_19.png" /> All commercial buildings'
            });
var format_Commercialbuildingsretailonly_20 = new ol.format.GeoJSON();
var features_Commercialbuildingsretailonly_20 = format_Commercialbuildingsretailonly_20.readFeatures(json_Commercialbuildingsretailonly_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_Commercialbuildingsretailonly_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Commercialbuildingsretailonly_20.addFeatures(features_Commercialbuildingsretailonly_20);
var lyr_Commercialbuildingsretailonly_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Commercialbuildingsretailonly_20, 
                style: style_Commercialbuildingsretailonly_20,
                popuplayertitle: 'Commercial buildings - retail only',
                interactive: true,
                title: '<img src="styles/legend/Commercialbuildingsretailonly_20.png" /> Commercial buildings - retail only'
            });
var format_Retailzone_labels_21 = new ol.format.GeoJSON();
var features_Retailzone_labels_21 = format_Retailzone_labels_21.readFeatures(json_Retailzone_labels_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_Retailzone_labels_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Retailzone_labels_21.addFeatures(features_Retailzone_labels_21);
var lyr_Retailzone_labels_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Retailzone_labels_21, 
                style: style_Retailzone_labels_21,
                popuplayertitle: 'Retail zone_labels',
                interactive: false,
                title: 'Retail zone_labels'
            });
var group_RetailZonesBuildings = new ol.layer.Group({
                                layers: [lyr_Wickersley_4,lyr_Wath_5,lyr_Todwick_6,lyr_Thurcroft_7,lyr_Swinton_8,lyr_Swallownest_9,lyr_RotherhamTownCentre_10,lyr_RawmarshNorthandSouth_11,lyr_Parkgate_12,lyr_Maltby_13,lyr_Dinnington_14,lyr_Brinsworth_15,lyr_Bramley_16,lyr_Aston_17,lyr_Aughton_18,lyr_Allcommercialbuildings_19,lyr_Commercialbuildingsretailonly_20,lyr_Retailzone_labels_21,],
                                fold: 'open',
                                title: 'Retail Zones & Buildings'});
var group_Basemap = new ol.layer.Group({
                                layers: [lyr_Basemap2Noplacelabels_0,lyr_Basemap1GoogleMaps_1,lyr_RotherhamElectoralWards_2,lyr_RotherhamMBCBorder_3,],
                                fold: 'open',
                                title: 'Basemap'});

lyr_Basemap2Noplacelabels_0.setVisible(true);lyr_Basemap1GoogleMaps_1.setVisible(true);lyr_RotherhamElectoralWards_2.setVisible(false);lyr_RotherhamMBCBorder_3.setVisible(true);lyr_Wickersley_4.setVisible(true);lyr_Wath_5.setVisible(true);lyr_Todwick_6.setVisible(true);lyr_Thurcroft_7.setVisible(true);lyr_Swinton_8.setVisible(true);lyr_Swallownest_9.setVisible(true);lyr_RotherhamTownCentre_10.setVisible(true);lyr_RawmarshNorthandSouth_11.setVisible(true);lyr_Parkgate_12.setVisible(true);lyr_Maltby_13.setVisible(true);lyr_Dinnington_14.setVisible(true);lyr_Brinsworth_15.setVisible(true);lyr_Bramley_16.setVisible(true);lyr_Aston_17.setVisible(true);lyr_Aughton_18.setVisible(true);lyr_Allcommercialbuildings_19.setVisible(true);lyr_Commercialbuildingsretailonly_20.setVisible(true);lyr_Retailzone_labels_21.setVisible(true);
var layersList = [group_Basemap,group_RetailZonesBuildings];
lyr_RotherhamElectoralWards_2.set('fieldAliases', {'fid': 'fid', 'label': 'label', 'name': 'name', 'wd22cd': 'wd22cd', 'wd22nm': 'wd22nm', 'wd22nmw': 'wd22nmw', });
lyr_RotherhamMBCBorder_3.set('fieldAliases', {'ctry22cd': 'ctry22cd', 'ctry22nm': 'ctry22nm', 'ctry22nmw': 'ctry22nmw', 'label': 'label', 'name': 'name', });
lyr_Wickersley_4.set('fieldAliases', {'id': 'id', 'Area': 'Area', });
lyr_Wath_5.set('fieldAliases', {'id': 'id', 'Area': 'Area', });
lyr_Todwick_6.set('fieldAliases', {'id': 'id', 'Area': 'Area', });
lyr_Thurcroft_7.set('fieldAliases', {'id': 'id', 'Area': 'Area', });
lyr_Swinton_8.set('fieldAliases', {'id': 'id', 'Area': 'Area', });
lyr_Swallownest_9.set('fieldAliases', {'id': 'id', 'Area': 'Area', });
lyr_RotherhamTownCentre_10.set('fieldAliases', {'id': 'id', 'Area': 'Area', });
lyr_RawmarshNorthandSouth_11.set('fieldAliases', {'id': 'id', 'Area': 'Area', });
lyr_Parkgate_12.set('fieldAliases', {'id': 'id', 'Area': 'Area', });
lyr_Maltby_13.set('fieldAliases', {'id': 'id', 'Area': 'Area', });
lyr_Dinnington_14.set('fieldAliases', {'id': 'id', 'Area': 'Area', });
lyr_Brinsworth_15.set('fieldAliases', {'id': 'id', 'Area': 'Area', });
lyr_Bramley_16.set('fieldAliases', {'id': 'id', 'Area': 'Area', });
lyr_Aston_17.set('fieldAliases', {'id': 'id', 'Area': 'Area', });
lyr_Aughton_18.set('fieldAliases', {'id': 'id', 'Area': 'Area', });
lyr_Allcommercialbuildings_19.set('fieldAliases', {'fid': 'fid', 'osid': 'osid', 'versiondat': 'versiondat', 'versionava': 'versionava', 'versiona_1': 'versiona_1', 'changetype': 'changetype', 'geometry_a': 'geometry_a', 'geometry_u': 'geometry_u', 'theme': 'theme', 'descriptio': 'descriptio', 'descript_1': 'descript_1', 'physicalst': 'physicalst', 'physical_1': 'physical_1', 'buildingpa': 'buildingpa', 'isinsite': 'isinsite', 'primarysit': 'primarysit', 'containing': 'containing', 'mainbuildi': 'mainbuildi', 'mainbuil_1': 'mainbuil_1', 'mainbuil_2': 'mainbuil_2', 'buildingus': 'buildingus', 'building_1': 'building_1', 'building_2': 'building_2', 'building_3': 'building_3', 'building_4': 'building_4', 'building_5': 'building_5', 'building_6': 'building_6', 'connectivi': 'connectivi', 'connecti_1': 'connecti_1', 'connecti_2': 'connecti_2', 'constructi': 'constructi', 'construc_1': 'construc_1', 'construc_2': 'construc_2', 'construc_3': 'construc_3', 'construc_4': 'construc_4', 'construc_5': 'construc_5', 'buildingag': 'buildingag', 'building_7': 'building_7', 'building_8': 'building_8', 'building_9': 'building_9', 'building10': 'building10', 'building11': 'building11', 'building12': 'building12', 'basementpr': 'basementpr', 'basement_1': 'basement_1', 'basement_2': 'basement_2', 'basement_3': 'basement_3', 'basement_4': 'basement_4', 'basement_5': 'basement_5', 'basement_6': 'basement_6', 'numberoffl': 'numberoffl', 'numberof_1': 'numberof_1', 'numberof_2': 'numberof_2', 'numberof_3': 'numberof_3', 'numberof_4': 'numberof_4', 'height_abs': 'height_abs', 'height_a_1': 'height_a_1', 'height_a_2': 'height_a_2', 'height_rel': 'height_rel', 'height_r_1': 'height_r_1', 'height_con': 'height_con', 'height_evi': 'height_evi', 'height_upd': 'height_upd', 'roofmateri': 'roofmateri', 'roofmate_1': 'roofmate_1', 'roofmate_2': 'roofmate_2', 'roofmate_3': 'roofmate_3', 'roofmate_4': 'roofmate_4', 'roofmate_5': 'roofmate_5', 'roofmate_6': 'roofmate_6', 'roofshapea': 'roofshapea', 'roofshap_1': 'roofshap_1', 'roofshap_2': 'roofshap_2', 'roofshap_3': 'roofshap_3', 'roofshap_4': 'roofshap_4', 'roofshap_5': 'roofshap_5', 'roofshap_6': 'roofshap_6', 'roofshap_7': 'roofshap_7', 'roofshap_8': 'roofshap_8', 'roofshap_9': 'roofshap_9', 'roofshap10': 'roofshap10', 'roofshap11': 'roofshap11', 'roofshap12': 'roofshap12', 'roofshap13': 'roofshap13', 'roofshap14': 'roofshap14', 'roofshap15': 'roofshap15', 'roofshap16': 'roofshap16', 'fid_2': 'fid_2', 'uprn': 'uprn', 'versiond_1': 'versiond_1', 'versiona_2': 'versiona_2', 'versiona_3': 'versiona_3', 'changety_1': 'changety_1', 'theme_2': 'theme_2', 'descript_2': 'descript_2', 'organisati': 'organisati', 'poboxnumbe': 'poboxnumbe', 'subname': 'subname', 'name': 'name', 'number': 'number', 'streetname': 'streetname', 'locality': 'locality', 'townname': 'townname', 'islandname': 'islandname', 'postcode': 'postcode', 'fulladdres': 'fulladdres', 'country': 'country', 'alternatel': 'alternatel', 'alternat_1': 'alternat_1', 'alternat_2': 'alternat_2', 'alternat_3': 'alternat_3', 'alternat_4': 'alternat_4', 'alternat_5': 'alternat_5', 'alternat_6': 'alternat_6', 'alternat_7': 'alternat_7', 'alternat_8': 'alternat_8', 'floorlevel': 'floorlevel', 'lowestfloo': 'lowestfloo', 'highestflo': 'highestflo', 'classifica': 'classifica', 'classifi_1': 'classifi_1', 'primarycla': 'primarycla', 'secondaryc': 'secondaryc', 'tertiarycl': 'tertiarycl', 'quaternary': 'quaternary', 'buildstatu': 'buildstatu', 'buildsta_1': 'buildsta_1', 'addresssta': 'addresssta', 'postcodeso': 'postcodeso', 'parentuprn': 'parentuprn', 'rootuprn': 'rootuprn', 'hierarchyl': 'hierarchyl', 'usrn': 'usrn', 'usrnmatchi': 'usrnmatchi', 'localcusto': 'localcusto', 'localcus_1': 'localcus_1', 'lowertierl': 'lowertierl', 'easting': 'easting', 'northing': 'northing', 'latitude': 'latitude', 'longitude': 'longitude', 'positional': 'positional', 'effectives': 'effectives', 'effectivee': 'effectivee', 'layer': 'layer', 'path': 'path', });
lyr_Commercialbuildingsretailonly_20.set('fieldAliases', {'fid': 'fid', 'osid': 'osid', 'versiondat': 'versiondat', 'versionava': 'versionava', 'versiona_1': 'versiona_1', 'changetype': 'changetype', 'geometry_a': 'geometry_a', 'geometry_u': 'geometry_u', 'theme': 'theme', 'descriptio': 'descriptio', 'descript_1': 'descript_1', 'physicalst': 'physicalst', 'physical_1': 'physical_1', 'buildingpa': 'buildingpa', 'isinsite': 'isinsite', 'primarysit': 'primarysit', 'containing': 'containing', 'mainbuildi': 'mainbuildi', 'mainbuil_1': 'mainbuil_1', 'mainbuil_2': 'mainbuil_2', 'buildingus': 'buildingus', 'building_1': 'building_1', 'building_2': 'building_2', 'building_3': 'building_3', 'building_4': 'building_4', 'building_5': 'building_5', 'building_6': 'building_6', 'connectivi': 'connectivi', 'connecti_1': 'connecti_1', 'connecti_2': 'connecti_2', 'constructi': 'constructi', 'construc_1': 'construc_1', 'construc_2': 'construc_2', 'construc_3': 'construc_3', 'construc_4': 'construc_4', 'construc_5': 'construc_5', 'buildingag': 'buildingag', 'building_7': 'building_7', 'building_8': 'building_8', 'building_9': 'building_9', 'building10': 'building10', 'building11': 'building11', 'building12': 'building12', 'basementpr': 'basementpr', 'basement_1': 'basement_1', 'basement_2': 'basement_2', 'basement_3': 'basement_3', 'basement_4': 'basement_4', 'basement_5': 'basement_5', 'basement_6': 'basement_6', 'numberoffl': 'numberoffl', 'numberof_1': 'numberof_1', 'numberof_2': 'numberof_2', 'numberof_3': 'numberof_3', 'numberof_4': 'numberof_4', 'height_abs': 'height_abs', 'height_a_1': 'height_a_1', 'height_a_2': 'height_a_2', 'height_rel': 'height_rel', 'height_r_1': 'height_r_1', 'height_con': 'height_con', 'height_evi': 'height_evi', 'height_upd': 'height_upd', 'roofmateri': 'roofmateri', 'roofmate_1': 'roofmate_1', 'roofmate_2': 'roofmate_2', 'roofmate_3': 'roofmate_3', 'roofmate_4': 'roofmate_4', 'roofmate_5': 'roofmate_5', 'roofmate_6': 'roofmate_6', 'roofshapea': 'roofshapea', 'roofshap_1': 'roofshap_1', 'roofshap_2': 'roofshap_2', 'roofshap_3': 'roofshap_3', 'roofshap_4': 'roofshap_4', 'roofshap_5': 'roofshap_5', 'roofshap_6': 'roofshap_6', 'roofshap_7': 'roofshap_7', 'roofshap_8': 'roofshap_8', 'roofshap_9': 'roofshap_9', 'roofshap10': 'roofshap10', 'roofshap11': 'roofshap11', 'roofshap12': 'roofshap12', 'roofshap13': 'roofshap13', 'roofshap14': 'roofshap14', 'roofshap15': 'roofshap15', 'roofshap16': 'roofshap16', 'fid_2': 'fid_2', 'uprn': 'uprn', 'versiond_1': 'versiond_1', 'versiona_2': 'versiona_2', 'versiona_3': 'versiona_3', 'changety_1': 'changety_1', 'theme_2': 'theme_2', 'descript_2': 'descript_2', 'organisati': 'organisati', 'poboxnumbe': 'poboxnumbe', 'subname': 'subname', 'name': 'name', 'number': 'number', 'streetname': 'streetname', 'locality': 'locality', 'townname': 'townname', 'islandname': 'islandname', 'postcode': 'postcode', 'fulladdres': 'fulladdres', 'country': 'country', 'alternatel': 'alternatel', 'alternat_1': 'alternat_1', 'alternat_2': 'alternat_2', 'alternat_3': 'alternat_3', 'alternat_4': 'alternat_4', 'alternat_5': 'alternat_5', 'alternat_6': 'alternat_6', 'alternat_7': 'alternat_7', 'alternat_8': 'alternat_8', 'floorlevel': 'floorlevel', 'lowestfloo': 'lowestfloo', 'highestflo': 'highestflo', 'classifica': 'classifica', 'classifi_1': 'classifi_1', 'primarycla': 'primarycla', 'secondaryc': 'secondaryc', 'tertiarycl': 'tertiarycl', 'quaternary': 'quaternary', 'buildstatu': 'buildstatu', 'buildsta_1': 'buildsta_1', 'addresssta': 'addresssta', 'postcodeso': 'postcodeso', 'parentuprn': 'parentuprn', 'rootuprn': 'rootuprn', 'hierarchyl': 'hierarchyl', 'usrn': 'usrn', 'usrnmatchi': 'usrnmatchi', 'localcusto': 'localcusto', 'localcus_1': 'localcus_1', 'lowertierl': 'lowertierl', 'easting': 'easting', 'northing': 'northing', 'latitude': 'latitude', 'longitude': 'longitude', 'positional': 'positional', 'effectives': 'effectives', 'effectivee': 'effectivee', 'layer': 'layer', 'path': 'path', });
lyr_Retailzone_labels_21.set('fieldAliases', {'id': 'id', 'Area': 'Area', });
lyr_RotherhamElectoralWards_2.set('fieldImages', {'fid': 'TextEdit', 'label': 'TextEdit', 'name': 'TextEdit', 'wd22cd': 'TextEdit', 'wd22nm': 'TextEdit', 'wd22nmw': 'TextEdit', });
lyr_RotherhamMBCBorder_3.set('fieldImages', {'ctry22cd': 'TextEdit', 'ctry22nm': 'TextEdit', 'ctry22nmw': 'TextEdit', 'label': 'TextEdit', 'name': 'TextEdit', });
lyr_Wickersley_4.set('fieldImages', {'id': 'TextEdit', 'Area': 'TextEdit', });
lyr_Wath_5.set('fieldImages', {'id': 'TextEdit', 'Area': 'TextEdit', });
lyr_Todwick_6.set('fieldImages', {'id': 'TextEdit', 'Area': 'TextEdit', });
lyr_Thurcroft_7.set('fieldImages', {'id': 'TextEdit', 'Area': 'TextEdit', });
lyr_Swinton_8.set('fieldImages', {'id': 'TextEdit', 'Area': 'TextEdit', });
lyr_Swallownest_9.set('fieldImages', {'id': 'TextEdit', 'Area': 'TextEdit', });
lyr_RotherhamTownCentre_10.set('fieldImages', {'id': 'TextEdit', 'Area': 'TextEdit', });
lyr_RawmarshNorthandSouth_11.set('fieldImages', {'id': 'TextEdit', 'Area': 'TextEdit', });
lyr_Parkgate_12.set('fieldImages', {'id': 'TextEdit', 'Area': 'TextEdit', });
lyr_Maltby_13.set('fieldImages', {'id': 'TextEdit', 'Area': 'TextEdit', });
lyr_Dinnington_14.set('fieldImages', {'id': 'TextEdit', 'Area': 'TextEdit', });
lyr_Brinsworth_15.set('fieldImages', {'id': 'TextEdit', 'Area': 'TextEdit', });
lyr_Bramley_16.set('fieldImages', {'id': 'TextEdit', 'Area': 'TextEdit', });
lyr_Aston_17.set('fieldImages', {'id': 'TextEdit', 'Area': 'TextEdit', });
lyr_Aughton_18.set('fieldImages', {'id': 'TextEdit', 'Area': 'TextEdit', });
lyr_Allcommercialbuildings_19.set('fieldImages', {'fid': 'TextEdit', 'osid': 'TextEdit', 'versiondat': 'DateTime', 'versionava': 'TextEdit', 'versiona_1': 'TextEdit', 'changetype': 'TextEdit', 'geometry_a': 'TextEdit', 'geometry_u': 'DateTime', 'theme': 'TextEdit', 'descriptio': 'TextEdit', 'descript_1': 'DateTime', 'physicalst': 'TextEdit', 'physical_1': 'DateTime', 'buildingpa': 'TextEdit', 'isinsite': 'CheckBox', 'primarysit': 'TextEdit', 'containing': 'TextEdit', 'mainbuildi': 'TextEdit', 'mainbuil_1': 'TextEdit', 'mainbuil_2': 'DateTime', 'buildingus': 'TextEdit', 'building_1': 'TextEdit', 'building_2': 'TextEdit', 'building_3': 'TextEdit', 'building_4': 'TextEdit', 'building_5': 'TextEdit', 'building_6': 'DateTime', 'connectivi': 'TextEdit', 'connecti_1': 'TextEdit', 'connecti_2': 'DateTime', 'constructi': 'TextEdit', 'construc_1': 'DateTime', 'construc_2': 'DateTime', 'construc_3': 'TextEdit', 'construc_4': 'TextEdit', 'construc_5': 'TextEdit', 'buildingag': 'TextEdit', 'building_7': 'TextEdit', 'building_8': 'DateTime', 'building_9': 'DateTime', 'building10': 'TextEdit', 'building11': 'TextEdit', 'building12': 'TextEdit', 'basementpr': 'TextEdit', 'basement_1': 'TextEdit', 'basement_2': 'DateTime', 'basement_3': 'DateTime', 'basement_4': 'TextEdit', 'basement_5': 'TextEdit', 'basement_6': 'TextEdit', 'numberoffl': 'TextEdit', 'numberof_1': 'DateTime', 'numberof_2': 'DateTime', 'numberof_3': 'TextEdit', 'numberof_4': 'TextEdit', 'height_abs': 'TextEdit', 'height_a_1': 'TextEdit', 'height_a_2': 'TextEdit', 'height_rel': 'TextEdit', 'height_r_1': 'TextEdit', 'height_con': 'TextEdit', 'height_evi': 'DateTime', 'height_upd': 'DateTime', 'roofmateri': 'TextEdit', 'roofmate_1': 'TextEdit', 'roofmate_2': 'TextEdit', 'roofmate_3': 'TextEdit', 'roofmate_4': 'DateTime', 'roofmate_5': 'DateTime', 'roofmate_6': 'TextEdit', 'roofshapea': 'TextEdit', 'roofshap_1': 'TextEdit', 'roofshap_2': 'TextEdit', 'roofshap_3': 'TextEdit', 'roofshap_4': 'TextEdit', 'roofshap_5': 'TextEdit', 'roofshap_6': 'TextEdit', 'roofshap_7': 'TextEdit', 'roofshap_8': 'TextEdit', 'roofshap_9': 'TextEdit', 'roofshap10': 'TextEdit', 'roofshap11': 'TextEdit', 'roofshap12': 'TextEdit', 'roofshap13': 'TextEdit', 'roofshap14': 'DateTime', 'roofshap15': 'DateTime', 'roofshap16': 'TextEdit', 'fid_2': 'TextEdit', 'uprn': 'TextEdit', 'versiond_1': 'DateTime', 'versiona_2': 'TextEdit', 'versiona_3': 'TextEdit', 'changety_1': 'TextEdit', 'theme_2': 'TextEdit', 'descript_2': 'TextEdit', 'organisati': 'TextEdit', 'poboxnumbe': 'TextEdit', 'subname': 'TextEdit', 'name': 'TextEdit', 'number': 'TextEdit', 'streetname': 'TextEdit', 'locality': 'TextEdit', 'townname': 'TextEdit', 'islandname': 'TextEdit', 'postcode': 'TextEdit', 'fulladdres': 'TextEdit', 'country': 'TextEdit', 'alternatel': 'TextEdit', 'alternat_1': 'TextEdit', 'alternat_2': 'TextEdit', 'alternat_3': 'TextEdit', 'alternat_4': 'TextEdit', 'alternat_5': 'TextEdit', 'alternat_6': 'TextEdit', 'alternat_7': 'TextEdit', 'alternat_8': 'TextEdit', 'floorlevel': 'TextEdit', 'lowestfloo': 'TextEdit', 'highestflo': 'TextEdit', 'classifica': 'TextEdit', 'classifi_1': 'TextEdit', 'primarycla': 'TextEdit', 'secondaryc': 'TextEdit', 'tertiarycl': 'TextEdit', 'quaternary': 'TextEdit', 'buildstatu': 'TextEdit', 'buildsta_1': 'DateTime', 'addresssta': 'TextEdit', 'postcodeso': 'TextEdit', 'parentuprn': 'TextEdit', 'rootuprn': 'TextEdit', 'hierarchyl': 'TextEdit', 'usrn': 'TextEdit', 'usrnmatchi': 'TextEdit', 'localcusto': 'TextEdit', 'localcus_1': 'TextEdit', 'lowertierl': 'TextEdit', 'easting': 'TextEdit', 'northing': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'positional': 'TextEdit', 'effectives': 'DateTime', 'effectivee': 'DateTime', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_Commercialbuildingsretailonly_20.set('fieldImages', {'fid': 'TextEdit', 'osid': 'TextEdit', 'versiondat': 'DateTime', 'versionava': 'TextEdit', 'versiona_1': 'TextEdit', 'changetype': 'TextEdit', 'geometry_a': 'TextEdit', 'geometry_u': 'DateTime', 'theme': 'TextEdit', 'descriptio': 'TextEdit', 'descript_1': 'DateTime', 'physicalst': 'TextEdit', 'physical_1': 'DateTime', 'buildingpa': 'TextEdit', 'isinsite': 'CheckBox', 'primarysit': 'TextEdit', 'containing': 'TextEdit', 'mainbuildi': 'TextEdit', 'mainbuil_1': 'TextEdit', 'mainbuil_2': 'DateTime', 'buildingus': 'TextEdit', 'building_1': 'TextEdit', 'building_2': 'TextEdit', 'building_3': 'TextEdit', 'building_4': 'TextEdit', 'building_5': 'TextEdit', 'building_6': 'DateTime', 'connectivi': 'TextEdit', 'connecti_1': 'TextEdit', 'connecti_2': 'DateTime', 'constructi': 'TextEdit', 'construc_1': 'DateTime', 'construc_2': 'DateTime', 'construc_3': 'TextEdit', 'construc_4': 'TextEdit', 'construc_5': 'TextEdit', 'buildingag': 'TextEdit', 'building_7': 'TextEdit', 'building_8': 'DateTime', 'building_9': 'DateTime', 'building10': 'TextEdit', 'building11': 'TextEdit', 'building12': 'TextEdit', 'basementpr': 'TextEdit', 'basement_1': 'TextEdit', 'basement_2': 'DateTime', 'basement_3': 'DateTime', 'basement_4': 'TextEdit', 'basement_5': 'TextEdit', 'basement_6': 'TextEdit', 'numberoffl': 'TextEdit', 'numberof_1': 'DateTime', 'numberof_2': 'DateTime', 'numberof_3': 'TextEdit', 'numberof_4': 'TextEdit', 'height_abs': 'TextEdit', 'height_a_1': 'TextEdit', 'height_a_2': 'TextEdit', 'height_rel': 'TextEdit', 'height_r_1': 'TextEdit', 'height_con': 'TextEdit', 'height_evi': 'DateTime', 'height_upd': 'DateTime', 'roofmateri': 'TextEdit', 'roofmate_1': 'TextEdit', 'roofmate_2': 'TextEdit', 'roofmate_3': 'TextEdit', 'roofmate_4': 'DateTime', 'roofmate_5': 'DateTime', 'roofmate_6': 'TextEdit', 'roofshapea': 'TextEdit', 'roofshap_1': 'TextEdit', 'roofshap_2': 'TextEdit', 'roofshap_3': 'TextEdit', 'roofshap_4': 'TextEdit', 'roofshap_5': 'TextEdit', 'roofshap_6': 'TextEdit', 'roofshap_7': 'TextEdit', 'roofshap_8': 'TextEdit', 'roofshap_9': 'TextEdit', 'roofshap10': 'TextEdit', 'roofshap11': 'TextEdit', 'roofshap12': 'TextEdit', 'roofshap13': 'TextEdit', 'roofshap14': 'DateTime', 'roofshap15': 'DateTime', 'roofshap16': 'TextEdit', 'fid_2': 'TextEdit', 'uprn': 'TextEdit', 'versiond_1': 'DateTime', 'versiona_2': 'TextEdit', 'versiona_3': 'TextEdit', 'changety_1': 'TextEdit', 'theme_2': 'TextEdit', 'descript_2': 'TextEdit', 'organisati': 'TextEdit', 'poboxnumbe': 'TextEdit', 'subname': 'TextEdit', 'name': 'TextEdit', 'number': 'TextEdit', 'streetname': 'TextEdit', 'locality': 'TextEdit', 'townname': 'TextEdit', 'islandname': 'TextEdit', 'postcode': 'TextEdit', 'fulladdres': 'TextEdit', 'country': 'TextEdit', 'alternatel': 'TextEdit', 'alternat_1': 'TextEdit', 'alternat_2': 'TextEdit', 'alternat_3': 'TextEdit', 'alternat_4': 'TextEdit', 'alternat_5': 'TextEdit', 'alternat_6': 'TextEdit', 'alternat_7': 'TextEdit', 'alternat_8': 'TextEdit', 'floorlevel': 'TextEdit', 'lowestfloo': 'TextEdit', 'highestflo': 'TextEdit', 'classifica': 'TextEdit', 'classifi_1': 'TextEdit', 'primarycla': 'TextEdit', 'secondaryc': 'TextEdit', 'tertiarycl': 'TextEdit', 'quaternary': 'TextEdit', 'buildstatu': 'TextEdit', 'buildsta_1': 'DateTime', 'addresssta': 'TextEdit', 'postcodeso': 'TextEdit', 'parentuprn': 'TextEdit', 'rootuprn': 'TextEdit', 'hierarchyl': 'TextEdit', 'usrn': 'TextEdit', 'usrnmatchi': 'TextEdit', 'localcusto': 'TextEdit', 'localcus_1': 'TextEdit', 'lowertierl': 'TextEdit', 'easting': 'TextEdit', 'northing': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'positional': 'TextEdit', 'effectives': 'DateTime', 'effectivee': 'DateTime', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_Retailzone_labels_21.set('fieldImages', {'id': 'TextEdit', 'Area': 'TextEdit', });
lyr_RotherhamElectoralWards_2.set('fieldLabels', {'fid': 'hidden field', 'label': 'hidden field', 'name': 'no label', 'wd22cd': 'hidden field', 'wd22nm': 'hidden field', 'wd22nmw': 'hidden field', });
lyr_RotherhamMBCBorder_3.set('fieldLabels', {'ctry22cd': 'no label', 'ctry22nm': 'no label', 'ctry22nmw': 'no label', 'label': 'no label', 'name': 'no label', });
lyr_Wickersley_4.set('fieldLabels', {'id': 'no label', 'Area': 'no label', });
lyr_Wath_5.set('fieldLabels', {'id': 'no label', 'Area': 'no label', });
lyr_Todwick_6.set('fieldLabels', {'id': 'no label', 'Area': 'no label', });
lyr_Thurcroft_7.set('fieldLabels', {'id': 'no label', 'Area': 'no label', });
lyr_Swinton_8.set('fieldLabels', {'id': 'no label', 'Area': 'no label', });
lyr_Swallownest_9.set('fieldLabels', {'id': 'no label', 'Area': 'no label', });
lyr_RotherhamTownCentre_10.set('fieldLabels', {'id': 'no label', 'Area': 'no label', });
lyr_RawmarshNorthandSouth_11.set('fieldLabels', {'id': 'no label', 'Area': 'no label', });
lyr_Parkgate_12.set('fieldLabels', {'id': 'no label', 'Area': 'no label', });
lyr_Maltby_13.set('fieldLabels', {'id': 'no label', 'Area': 'no label', });
lyr_Dinnington_14.set('fieldLabels', {'id': 'no label', 'Area': 'no label', });
lyr_Brinsworth_15.set('fieldLabels', {'id': 'no label', 'Area': 'no label', });
lyr_Bramley_16.set('fieldLabels', {'id': 'no label', 'Area': 'no label', });
lyr_Aston_17.set('fieldLabels', {'id': 'no label', 'Area': 'no label', });
lyr_Aughton_18.set('fieldLabels', {'id': 'no label', 'Area': 'no label', });
lyr_Allcommercialbuildings_19.set('fieldLabels', {'fid': 'hidden field', 'osid': 'hidden field', 'versiondat': 'hidden field', 'versionava': 'hidden field', 'versiona_1': 'hidden field', 'changetype': 'hidden field', 'geometry_a': 'hidden field', 'geometry_u': 'hidden field', 'theme': 'hidden field', 'descriptio': 'hidden field', 'descript_1': 'hidden field', 'physicalst': 'hidden field', 'physical_1': 'hidden field', 'buildingpa': 'hidden field', 'isinsite': 'hidden field', 'primarysit': 'hidden field', 'containing': 'hidden field', 'mainbuildi': 'hidden field', 'mainbuil_1': 'hidden field', 'mainbuil_2': 'hidden field', 'buildingus': 'hidden field', 'building_1': 'hidden field', 'building_2': 'hidden field', 'building_3': 'hidden field', 'building_4': 'hidden field', 'building_5': 'hidden field', 'building_6': 'hidden field', 'connectivi': 'hidden field', 'connecti_1': 'hidden field', 'connecti_2': 'hidden field', 'constructi': 'hidden field', 'construc_1': 'hidden field', 'construc_2': 'hidden field', 'construc_3': 'hidden field', 'construc_4': 'hidden field', 'construc_5': 'hidden field', 'buildingag': 'hidden field', 'building_7': 'hidden field', 'building_8': 'hidden field', 'building_9': 'hidden field', 'building10': 'hidden field', 'building11': 'hidden field', 'building12': 'hidden field', 'basementpr': 'hidden field', 'basement_1': 'hidden field', 'basement_2': 'hidden field', 'basement_3': 'hidden field', 'basement_4': 'hidden field', 'basement_5': 'hidden field', 'basement_6': 'hidden field', 'numberoffl': 'hidden field', 'numberof_1': 'hidden field', 'numberof_2': 'hidden field', 'numberof_3': 'hidden field', 'numberof_4': 'hidden field', 'height_abs': 'hidden field', 'height_a_1': 'hidden field', 'height_a_2': 'hidden field', 'height_rel': 'hidden field', 'height_r_1': 'hidden field', 'height_con': 'hidden field', 'height_evi': 'hidden field', 'height_upd': 'hidden field', 'roofmateri': 'hidden field', 'roofmate_1': 'hidden field', 'roofmate_2': 'hidden field', 'roofmate_3': 'hidden field', 'roofmate_4': 'hidden field', 'roofmate_5': 'hidden field', 'roofmate_6': 'hidden field', 'roofshapea': 'hidden field', 'roofshap_1': 'hidden field', 'roofshap_2': 'hidden field', 'roofshap_3': 'hidden field', 'roofshap_4': 'hidden field', 'roofshap_5': 'hidden field', 'roofshap_6': 'hidden field', 'roofshap_7': 'hidden field', 'roofshap_8': 'hidden field', 'roofshap_9': 'hidden field', 'roofshap10': 'hidden field', 'roofshap11': 'hidden field', 'roofshap12': 'hidden field', 'roofshap13': 'hidden field', 'roofshap14': 'hidden field', 'roofshap15': 'hidden field', 'roofshap16': 'hidden field', 'fid_2': 'hidden field', 'uprn': 'hidden field', 'versiond_1': 'hidden field', 'versiona_2': 'hidden field', 'versiona_3': 'hidden field', 'changety_1': 'hidden field', 'theme_2': 'hidden field', 'descript_2': 'hidden field', 'organisati': 'inline label - visible with data', 'poboxnumbe': 'hidden field', 'subname': 'hidden field', 'name': 'hidden field', 'number': 'hidden field', 'streetname': 'hidden field', 'locality': 'hidden field', 'townname': 'hidden field', 'islandname': 'hidden field', 'postcode': 'hidden field', 'fulladdres': 'inline label - always visible', 'country': 'hidden field', 'alternatel': 'hidden field', 'alternat_1': 'hidden field', 'alternat_2': 'hidden field', 'alternat_3': 'hidden field', 'alternat_4': 'hidden field', 'alternat_5': 'hidden field', 'alternat_6': 'hidden field', 'alternat_7': 'hidden field', 'alternat_8': 'hidden field', 'floorlevel': 'hidden field', 'lowestfloo': 'hidden field', 'highestflo': 'hidden field', 'classifica': 'hidden field', 'classifi_1': 'inline label - visible with data', 'primarycla': 'inline label - visible with data', 'secondaryc': 'inline label - visible with data', 'tertiarycl': 'inline label - visible with data', 'quaternary': 'hidden field', 'buildstatu': 'hidden field', 'buildsta_1': 'hidden field', 'addresssta': 'hidden field', 'postcodeso': 'hidden field', 'parentuprn': 'hidden field', 'rootuprn': 'hidden field', 'hierarchyl': 'hidden field', 'usrn': 'hidden field', 'usrnmatchi': 'hidden field', 'localcusto': 'hidden field', 'localcus_1': 'hidden field', 'lowertierl': 'hidden field', 'easting': 'hidden field', 'northing': 'hidden field', 'latitude': 'hidden field', 'longitude': 'hidden field', 'positional': 'hidden field', 'effectives': 'hidden field', 'effectivee': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', });
lyr_Commercialbuildingsretailonly_20.set('fieldLabels', {'fid': 'hidden field', 'osid': 'hidden field', 'versiondat': 'hidden field', 'versionava': 'hidden field', 'versiona_1': 'hidden field', 'changetype': 'hidden field', 'geometry_a': 'hidden field', 'geometry_u': 'hidden field', 'theme': 'hidden field', 'descriptio': 'hidden field', 'descript_1': 'hidden field', 'physicalst': 'hidden field', 'physical_1': 'hidden field', 'buildingpa': 'hidden field', 'isinsite': 'hidden field', 'primarysit': 'hidden field', 'containing': 'hidden field', 'mainbuildi': 'hidden field', 'mainbuil_1': 'hidden field', 'mainbuil_2': 'hidden field', 'buildingus': 'hidden field', 'building_1': 'hidden field', 'building_2': 'hidden field', 'building_3': 'hidden field', 'building_4': 'hidden field', 'building_5': 'hidden field', 'building_6': 'hidden field', 'connectivi': 'hidden field', 'connecti_1': 'hidden field', 'connecti_2': 'hidden field', 'constructi': 'hidden field', 'construc_1': 'hidden field', 'construc_2': 'hidden field', 'construc_3': 'hidden field', 'construc_4': 'hidden field', 'construc_5': 'hidden field', 'buildingag': 'hidden field', 'building_7': 'hidden field', 'building_8': 'hidden field', 'building_9': 'hidden field', 'building10': 'hidden field', 'building11': 'hidden field', 'building12': 'hidden field', 'basementpr': 'hidden field', 'basement_1': 'hidden field', 'basement_2': 'hidden field', 'basement_3': 'hidden field', 'basement_4': 'hidden field', 'basement_5': 'hidden field', 'basement_6': 'hidden field', 'numberoffl': 'hidden field', 'numberof_1': 'hidden field', 'numberof_2': 'hidden field', 'numberof_3': 'hidden field', 'numberof_4': 'hidden field', 'height_abs': 'hidden field', 'height_a_1': 'hidden field', 'height_a_2': 'hidden field', 'height_rel': 'hidden field', 'height_r_1': 'hidden field', 'height_con': 'hidden field', 'height_evi': 'hidden field', 'height_upd': 'hidden field', 'roofmateri': 'hidden field', 'roofmate_1': 'hidden field', 'roofmate_2': 'hidden field', 'roofmate_3': 'hidden field', 'roofmate_4': 'hidden field', 'roofmate_5': 'hidden field', 'roofmate_6': 'hidden field', 'roofshapea': 'hidden field', 'roofshap_1': 'hidden field', 'roofshap_2': 'hidden field', 'roofshap_3': 'hidden field', 'roofshap_4': 'hidden field', 'roofshap_5': 'hidden field', 'roofshap_6': 'hidden field', 'roofshap_7': 'hidden field', 'roofshap_8': 'hidden field', 'roofshap_9': 'hidden field', 'roofshap10': 'hidden field', 'roofshap11': 'hidden field', 'roofshap12': 'hidden field', 'roofshap13': 'hidden field', 'roofshap14': 'hidden field', 'roofshap15': 'hidden field', 'roofshap16': 'hidden field', 'fid_2': 'hidden field', 'uprn': 'hidden field', 'versiond_1': 'hidden field', 'versiona_2': 'hidden field', 'versiona_3': 'hidden field', 'changety_1': 'hidden field', 'theme_2': 'hidden field', 'descript_2': 'hidden field', 'organisati': 'header label - always visible', 'poboxnumbe': 'hidden field', 'subname': 'hidden field', 'name': 'hidden field', 'number': 'hidden field', 'streetname': 'hidden field', 'locality': 'hidden field', 'townname': 'hidden field', 'islandname': 'hidden field', 'postcode': 'hidden field', 'fulladdres': 'inline label - always visible', 'country': 'hidden field', 'alternatel': 'hidden field', 'alternat_1': 'hidden field', 'alternat_2': 'hidden field', 'alternat_3': 'hidden field', 'alternat_4': 'hidden field', 'alternat_5': 'hidden field', 'alternat_6': 'hidden field', 'alternat_7': 'hidden field', 'alternat_8': 'hidden field', 'floorlevel': 'hidden field', 'lowestfloo': 'hidden field', 'highestflo': 'hidden field', 'classifica': 'hidden field', 'classifi_1': 'hidden field', 'primarycla': 'no label', 'secondaryc': 'no label', 'tertiarycl': 'no label', 'quaternary': 'no label', 'buildstatu': 'hidden field', 'buildsta_1': 'hidden field', 'addresssta': 'hidden field', 'postcodeso': 'hidden field', 'parentuprn': 'hidden field', 'rootuprn': 'hidden field', 'hierarchyl': 'hidden field', 'usrn': 'hidden field', 'usrnmatchi': 'hidden field', 'localcusto': 'hidden field', 'localcus_1': 'hidden field', 'lowertierl': 'hidden field', 'easting': 'hidden field', 'northing': 'hidden field', 'latitude': 'hidden field', 'longitude': 'hidden field', 'positional': 'hidden field', 'effectives': 'hidden field', 'effectivee': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', });
lyr_Retailzone_labels_21.set('fieldLabels', {'id': 'no label', 'Area': 'no label', });
lyr_Retailzone_labels_21.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});