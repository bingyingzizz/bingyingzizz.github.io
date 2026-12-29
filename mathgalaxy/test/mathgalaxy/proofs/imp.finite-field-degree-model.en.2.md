# imp.finite-field-degree-model · implication · reviewed translation

If $[E:F]=n$, then after choosing a basis we can specify each element by $n$ independently chosen coordinates, giving $q^n$ elements. Conversely, if $|E|=q^n$, then by the finite field cardinality formula $q^{[E:F]}=q^n$, so the degree is $n$.

By the splitting field characterization of finite fields, every element of a field with $q^n$ elements is a root of $X^{q^n}-X$. Hence this field is also a splitting field of the polynomial over $F$. Conversely, by uniqueness of splitting fields, any such splitting field is isomorphic to the field just constructed, so its cardinality is $q^n$. We are extending the identity on $F$, so the isomorphism fixes all of $F$.

> continued in proofs/imp.finite-field-degree-model.en.3.md
