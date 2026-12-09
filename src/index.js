export function freeze(targetNode) {
    // Options for the observer (which mutations to observe)
    const config = {
        attributeOldValue: true,
        characterDataOldValue: true,
        characterData: true,
        attributes: true,
        childList: true,
        subtree: true
    };

    const textNodeOriginalValueMap = new Map();
    // element -> Map(attributeName -> original value, or null if it was absent)
    const originalAttributesMap = new WeakMap();
    const originalHTML = targetNode.innerHTML;

    // Callback function to execute when mutations are observed
    const callback = (mutationList, observer) => {
        for (const mutation of mutationList) {
            if (mutation.type === 'attributes') {
                // Handled before the isChangeInProgress check so an attribute
                // edit batched with another revert on the same element isn't
                // skipped. No lock needed: the first oldValue seen for an
                // attribute is its original, and our own revert's echo is
                // ignored because the value then already matches it.
                const element = mutation.target;
                const ns = mutation.attributeNamespace;
                const name = mutation.attributeName;
                const key = (ns || '') + '|' + name;
                let originals = originalAttributesMap.get(element);
                if (!originals) {
                    originals = new Map();
                    originalAttributesMap.set(element, originals);
                }
                if (!originals.has(key)) {
                    originals.set(key, mutation.oldValue);
                }
                const original = originals.get(key);
                if (element.getAttributeNS(ns, name) === original) {
                    continue;
                }
                if (original === null) {
                    element.removeAttributeNS(ns, name);
                } else {
                    element.setAttributeNS(ns, name, original);
                }
                continue;
            }

            if (mutation.target.isChangeInProgress) {
                continue;
            }

            if (mutation.type === 'characterData') {
                if (!textNodeOriginalValueMap.get(mutation.target)) {
                    textNodeOriginalValueMap.set(mutation.target, mutation.oldValue === null ? mutation.target.textContent : mutation.oldValue);
                } else if (mutation.target.textContent === textNodeOriginalValueMap.get(mutation.target)) {
                    continue;
                }

                if (mutation.oldValue === null) {
                    textNodeOriginalValueMap.set(mutation.target, mutation.target.textContent);
                    continue;
                }

                mutation.target.isChangeInProgress = true;

                // revert value
                mutation.target.textContent = textNodeOriginalValueMap.get(mutation.target);
            } else if (mutation.type === 'childList') {
                mutation.target.isChangeInProgress = true;

                // Revert to original HTML if child nodes are added or removed
                targetNode.innerHTML = originalHTML;
            }

            setTimeout(() => {
                // reset lock
                mutation.target.isChangeInProgress = false;
            });
        }
    };

    // Create an observer instance linked to the callback function
    const observer = new MutationObserver(callback);

    // Start observing the target node for configured mutations
    observer.observe(targetNode, config);

    // Later, you can stop observing
    // observer.disconnect();
}

export default { freeze };
