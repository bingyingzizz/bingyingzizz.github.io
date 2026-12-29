# imp.quotient-partition · implication · draft translation

def.quotient-set + def.equivalence-relation + ax.ext ⇒ prop.quotient-partition

Compare equivalence classes that have an element in common

By reflexivity of the given `def.equivalence-relation`, $a\in[a]$, so every class is nonempty and the classes cover $A$. By the definitions in `def.quotient-set`, every element of the quotient set has the form $[a]=q(a)$, so the projection is surjective. If $a\sim b$, then transitivity shows that $x\sim a$ implies $x\sim b$. Symmetry permits interchanging $a,b$, so both classes have the same elements and are equal by extensionality. Conversely, $a\in[a]=[b]$ gives $a\sim b$. If two classes share an element $x$, they both equal $[x]$.

> continued in proofs/imp.quotient-partition.en.2.md
