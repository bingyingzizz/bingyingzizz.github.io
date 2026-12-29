# imp.rational-embedding · implication · draft translation

def.nat-arith + def.int + thm.int-ring + prop.nat-order-arithmetic + thm.rat-ordered-field + prop.order-rules + prop.fraction-field-universal + thm.induction ⇒ prop.rational-embedding

Determining the images of natural numbers, integers, and fractions in turn

Write $1=1_K$. By `thm.induction`, recursively define $\nu:\mathbb N\to K$ by $\nu(0)=0$ and $\nu(S(n))=\nu(n)+1$. Fix $m$ and induct on $n$ to get $\nu(m+n)=\nu(m)+\nu(n)$, then use this to obtain $\nu(mn)=\nu(m)\nu(n)$. By `prop.order-rules`, in $K$ we have $0<1$ and sums of positive elements are positive. Hence $n\ne0$ implies $\nu(n)>0$.

> continued in proofs/imp.rational-embedding.en.2.md
