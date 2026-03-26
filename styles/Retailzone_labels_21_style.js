var size = 0;
var placement = 'point';

var style_Retailzone_labels_21 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("''");
    var labelFont = "15.600000000000001px \'Microsoft JhengHei UI\', sans-serif";
    var labelFill = "#323232";
    var bufferColor = "#e7e948";
    var bufferWidth = 3.0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'point';
    if (feature.get("Area") !== null) {
        labelText = String(feature.get("Area"));
    }
    
    var style = [ new ol.style.Style({
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor, bufferWidth)
    })];;

    return style;
};
