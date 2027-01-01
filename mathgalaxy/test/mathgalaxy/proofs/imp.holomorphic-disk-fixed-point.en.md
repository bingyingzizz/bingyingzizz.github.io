# imp.holomorphic-disk-fixed-point · implication · draft translation

thm.rouche + cor.heine-borel + thm.metric-compact-equiv ⇒ cor.holomorphic-disk-fixed-point

Shrink the image first, then apply Rouché's theorem

Fix $0<s<1$ and take $s<r<1$. On $|z|=r$, we have $|sf(z)|\le s<r=|z|$. Both $z$ and $-sf(z)$ are holomorphic on and inside this circle. By Rouché's theorem, $z-sf(z)$ has exactly one zero inside the circle, counting multiplicity; denote it by $z_s$, so $z_s=sf(z_s)$. Any solution $z$ of $z=sf(z)$ in the closed disk satisfies $|z|\le s<r$. Hence it must equal $z_s$, which proves uniqueness in the entire closed disk.

> continued in proofs/imp.holomorphic-disk-fixed-point.en.2.md
