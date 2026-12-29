# imp.steinitz · implication · draft translation

If $k<n$, express $v_{k+1}$ in terms of this list. At least one remaining original vector has a nonzero coefficient, since otherwise $v_{k+1}$ would lie in the span of the first $k$ vectors, contradicting independence. Thus $k<m$. By `prop.vector-scalar-laws`, multiplying by the inverse of that coefficient lets us solve for this original vector. It is therefore a linear combination of $v_{k+1}$ and the other vectors, so replacing it by $v_{k+1}$ preserves the spanning property in $V$. We can thus complete all $n$ exchanges, giving $n\le m$.

> continued in proofs/imp.steinitz.en.3.md
