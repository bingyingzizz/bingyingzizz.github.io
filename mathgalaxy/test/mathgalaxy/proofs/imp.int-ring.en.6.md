# imp.int-ring · implication · draft translation

- Independence of representatives: suppose $a + b' = a' + b$, $c + d' = c' + d$, and $a + d \le b + c$. Then $(a'+d') + (b+c) = (a'+b) + (c+d') = (a+b') + (c'+d) = (b'+c') + (a+d) \le (b'+c') + (b+c)$. Cancelling $b + c$ gives $a' + d' \le b' + c'$.
- Total order: reflexivity, antisymmetry (since $a+d = b+c$ means $[a,b]=[c,d]$), and comparability follow from the total order on the natural numbers. For transitivity, add $a + d \le b + c$ and $c + f \le d + e$ and cancel $c + d$ to obtain $a + f \le b + e$.
- Compatibility with addition: in the inequality defining $[a,b] \le [c,d]$, add $e + f$ to both sides to obtain $[a+e, b+f] \le [c+e, d+f]$.
- Compatibility with multiplication: suppose $x = [a,b] \le y = [c,d]$ and 

> continued in proofs/imp.int-ring.en.7.md
