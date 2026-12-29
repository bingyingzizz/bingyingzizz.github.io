# imp.univalent-inverse · implication · draft translation

thm.open-mapping + prop.zero-isolated + thm.rouche + thm.evt ⇒ prop.univalent-inverse

Compare local multiplicities, then compute the inverse map's difference quotient

Take any $z_0\in U$ and set $F(z)=f(z)-f(z_0)$. By `prop.zero-isolated` locally $F(z)=(z-z_0)^m g(z)$, where $m\ge1$ and $g(z_0)\ne0$. Since
$$F'(z)=(z-z_0)^{m-1}\bigl(mg(z)+(z-z_0)g'(z)\bigr),$$
the factor in parentheses is nonzero at the center. Choose a sufficiently small closed disk such that $F$ and $F'$ are both nonzero in the punctured disk and on its boundary. By `thm.evt` the minimum of $|F|$ on the boundary, denoted $\delta$, is positive.

> continued in proofs/imp.univalent-inverse.en.2.md
