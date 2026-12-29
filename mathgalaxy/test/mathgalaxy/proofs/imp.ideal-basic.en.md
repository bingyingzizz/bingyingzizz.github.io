# imp.ideal-basic · implication · draft translation

def.ideal + def.ring + def.ideal-sum-product ⇒ prop.ideal-basic

Checking addition and two-sided absorption in each case

A subset that contains zero and is closed under differences is an additive subgroup, because $-x=0-x$ and $x+y=x-(-y)$.

**(i)** The intersection $I \cap J$ contains zero and is closed under differences. For $a \in A$ and $x \in I\cap J$ we have $ax, xa \in I$, and both are also $\in J$.

The set $I+J$ contains zero, and $(x+y)-(x_1+y_1)=(x-x_1)+(y-y_1)\in I+J$, so it is an additive subgroup.

For $x + y \in I + J$, we have $a(x+y) = ax + ay \in I + J$, and right multiplication is similar.

For containment, $I = I + 0 \subseteq I + J$, and similarly for $J$.

> continued in proofs/imp.ideal-basic.en.2.md
