# dep-flt-zorn · implication · draft translation

def.filter + lem.zorn ⇒ prop.ultrafilter-extension

Take a maximal extension under inclusion, then examine complements

**Extension.** Fix a filter and order all filters containing it by inclusion. The union of a nonempty chain is again a filter, since any two members occur together in some term of the chain. The original filter is an upper bound for the empty chain. By `lem.zorn` a maximal element exists. Any filter containing this maximal element also contains the original filter, so it is maximal among all filters, i.e. an ultrafilter.

> continued in proofs/dep-flt-zorn.en.2.md
