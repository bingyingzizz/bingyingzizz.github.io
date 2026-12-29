# imp.cech-interval-vanishing · implication · draft translation

Given any open cover, choose a Lebesgue number by `lem.lebesgue-number`, say $\delta>0$. Choose a positive integer $r$ with $4/(3r)<\delta$. Intersect the open intervals centered at $k/r$ of radius $2/(3r)$ with $[0,1]$, obtaining $I_k$ for $0\le k\le r$ as a refinement. Each point is within $1/(2r)$ of the nearest center, while each piece has diameter at most $4/(3r)$, so these cover and refine the original cover. Two pieces intersect only if the distance between their centers is less than $4/(3r)$, so only adjacent pieces intersect, in nonempty connected intervals.
By `prop.cech-ordered-comparison` we may use strictly increasing indices. By `prop.constant-sheaf-top` sections of the constant sheaf are loc

> continued in proofs/imp.cech-interval-vanishing.en.3.md
