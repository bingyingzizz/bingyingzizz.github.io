# imp.boolean-algebra-laws · implication · draft translation

def.boolean-algebra ⇒ prop.boolean-algebra-laws

Compare two complements using distributivity

**1.** By definition of $\le$, $(a\vee b)\wedge a=a$ and $a\vee(a\wedge c)=a$. Apply distributivity twice:
$$(a\vee b)\wedge(a\vee c)=\bigl((a\vee b)\wedge a\bigr)\vee\bigl((a\vee b)\wedge c\bigr)=a\vee(a\wedge c)\vee(b\wedge c)=a\vee(b\wedge c).$$

**2.** Suppose $b,c$ are both complements of $a$. Then
$$b=b\wedge(a\vee c)=(b\wedge a)\vee(b\wedge c)=b\wedge c,$$
so $b\le c$. Symmetrically $c\le b$, hence $b=c$. The two conditions for a complement are symmetric in $a$ and $\neg a$, so $a$ is the complement of $\neg a$, and uniqueness gives $\neg(\neg a)=a$.

> continued in proofs/imp.boolean-algebra-laws.en.2.md
