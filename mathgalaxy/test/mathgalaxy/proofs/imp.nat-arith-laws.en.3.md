# imp.nat-arith-laws · implication · draft translation

**⑤ Multiplication**: first prove $0 \cdot n = 0$ and $S(m)\cdot n = m\cdot n + n$, both by induction on $n$; the zero cases hold directly. Also $m\cdot1=m\cdot0+m=0+m=m$. In the successor step the first formula only adds zero, and for the second, ③④ give $S(m)S(n)=(mn+n)+S(m)=(mn+m)+S(n)=mS(n)+S(n)$. Then induction on $n$ gives commutativity of multiplication: the zero case uses the first formula, and the successor step uses the second to get $mS(n)=mn+m=nm+m=S(n)m$.

> continued in proofs/imp.nat-arith-laws.en.4.md
