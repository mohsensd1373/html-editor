
// JsTree Plugin - Custom Text (you can use what you want instead of required `text` key)
(function ($) {
    "use strict";
    $.jstree.defaults.customtext = 'text';
    $.jstree.plugins.customtext = function (text_key, parent) {

        var self = this;
        this.customtext_transformer = function (values) {
          //console.log(text_key);
          if(text_key.constructor === Array){
            $.each( values, function( key, value ) {
               for ( var i = 0; i < text_key.length; i++ ) {
                 if(value[text_key[i]].trim()!="" && value[text_key[i]]!=null){
                   values[key]['text'] = value[text_key[i]];
                   break;
                 }
               }


              //  delete value[text_key];
                if (typeof value['children'] === 'object' && value['children'].length) {
                    values[key]['children'] = self.customtext_transformer(value['children']);
                }
            });
            //console.log(values);
            return values;
          }
            // if (text_key === 'text') {
            //     return values;
            // }

        };
        this.init = function (el, options) {
            options.core.data = self.customtext_transformer(options.core.data);
            parent.init(el, options);
        };
    };
})(jQuery);

/** Example:
$('#container').jstree({ // used `name` instead of `text`
    core: {data: [{"name": "Root node", "children": [{"name": "Child node 1"}, {"name": "Child node 2"}]}]},
    plugins: ['customtext'],
    customtext: 'name'
});
*/
