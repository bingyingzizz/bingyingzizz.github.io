# imp.limsup-criterion · implication · draft translation

def.limsup-liminf + def.sequence-limit + def.extended-real + def.bound + prop.extended-real-complete-order ⇒ prop.limsup-criterion

Squeeze the sequence with monotone tail bounds

By `prop.extended-real-complete-order`, all suprema and infima taken in the extended real numbers below exist.

**Limits of tail extrema.** Tail sets shrink as $n$ increases, so $U_n$ is nonincreasing and $V_n$ nondecreasing. For arbitrary $n,k$ take $m=\max\{n,k\}$, giving $V_n\le V_m\le U_m\le U_k$, hence $\liminf x_n\le\limsup x_n$.

> continued in proofs/imp.limsup-criterion.en.2.md
