# imp.convex-criterion · implication · draft translation

If $f$ is strictly convex, take $x<w<z$. Apply the inequalities just proved to $x<w$ and $w<z$ separately and use the strict secant slope criterion to obtain $f'(x)\le R(x,w)<R(w,z)\le f'(z)$. Thus $f'$ is strictly increasing.

**From the derivative to convexity.** Differentiability implies that $f$ is continuous on every closed subinterval. Given $x<w<z$, apply the mean value theorem on $[x,w]$ and $[w,z]$ to obtain $R(x,w)=f'(\xi_1)$ and $R(w,z)=f'(\xi_2)$ with $x<\xi_1<w<\xi_2<z$. If $f'$ is nondecreasing, then $R(x,w)\le R(w,z)$. If $f'$ is strictly increasing, the inequality is strict. By the secant slope criterion, $f$ is convex or strictly convex, respectively.

> continued in proofs/imp.convex-criterion.en.3.md
