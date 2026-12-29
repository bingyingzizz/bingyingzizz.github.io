# imp.id-vanishing · implication · draft translation

def.injective-dimension + thm.mod-enough-injectives + thm.ext-balanced + thm.ext1-extensions + def.injective-module ⇒ prop.id-vanishing

Truncating an injective resolution and splitting extensions in degree one

Under (1), choose an injective resolution of length at most the stated bound. It computes Ext by `thm.ext-balanced`, with zero cochain terms for $k>n$. Thus (1) implies (3); taking $k=n+1$ gives (4).

By `thm.mod-enough-injectives`, take any injective resolution of $M$. According to `thm.ext-balanced`, the tail beginning at $I^n$ is an injective resolution of $C^n$, and the terms and adjacent differentials around degree $n+1$ of the original complex coincide with those around degree one of the tail. Thus

> continued in proofs/imp.id-vanishing.en.2.md
