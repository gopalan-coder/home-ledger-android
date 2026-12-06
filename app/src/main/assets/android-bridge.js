(function () {
    if (!window.AndroidBridge || window.Notification) return;

    var pendingResolvers = [];

    window.__onAndroidNotificationPermission = function (status) {
        var resolvers = pendingResolvers.slice();
        pendingResolvers.length = 0;
        for (var i = 0; i < resolvers.length; i++) {
            resolvers[i](status);
        }
    };

    function AndroidNotification(title, options) {
        var body = (options && options.body) ? String(options.body) : '';
        window.AndroidBridge.showNotification(String(title || 'Home Ledger'), body);
    }

    Object.defineProperty(AndroidNotification, 'permission', {
        get: function () {
            try {
                return window.AndroidBridge.getNotificationPermission();
            } catch (e) {
                return 'default';
            }
        }
    });

    AndroidNotification.requestPermission = function () {
        return new Promise(function (resolve) {
            pendingResolvers.push(resolve);
            window.AndroidBridge.requestNotificationPermission();
        });
    };

    window.Notification = AndroidNotification;
})();
