# imp.darboux-refinement · implication · draft translation

def.darboux-sum + def.riemann-sum + def.partition ⇒ prop.darboux-refinement

Darboux sum bounds and monotonicity under refinement

Every tagged value lies between its subinterval infimum and supremum. Multiply by lengths and sum to obtain both bounds. When refining a partition, each smaller subinterval's infimum is at least that of the original, while its supremum is at most that of the original. The lengths sum to the original length, so lower sums do not decrease and upper sums do not increase. Finally take a common refinement $T=P\cup Q$ to get $L(f,P)\le L(f,T)\le U(f,T)\le U(f,Q)$.

[Chinese original](./imp.darboux-refinement.md)
