# imp.nat-arith-laws · implication · draft translation

**⑤ Multiplication.** First prove $0 \cdot n = 0$ and $S(m)\cdot n = m\cdot n + n$, both by induction on $n$. Both base cases hold directly. Also $m\cdot1=m\cdot0+m=0+m=m$. In the successor step for the first identity we merely add zero; for the second, ③ and ④ give $S(m)S(n)=(mn+n)+S(m)=(mn+m)+S(n)=mS(n)+S(n)$. A further induction on $n$ gives commutativity of multiplication: the base case uses the first identity, and in the successor step the second gives $mS(n)=mn+m=nm+m=S(n)m$.

> continued in proofs/imp.nat-arith-laws.en.4.md
