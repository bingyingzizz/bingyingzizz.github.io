# imp.h2-extensions · implication · draft translation

**From an extension to a cocycle.** By `prop.cocycle-2-quotient`, 2-cocycles modulo 2-coboundaries compute $H^2(G,A)$. By `prop.group-extension-action`, conjugation defines the action on the kernel. For the extension $1\to A\xrightarrow{i}E\xrightarrow{\pi}G\to1$, use the axiom of choice to pick a section $\sigma$ from the nonempty fibers, specifying $\sigma(1)=1$. By exactness, there is a unique $c(g,h)$ satisfying
$$\sigma(g)\sigma(h)=i(c(g,h))\sigma(gh).$$
Using $\sigma(g)i(a)=i(g\cdot a)\sigma(g)$, comparing the two bracketings of $\sigma(g)\sigma(h)\sigma(k)$ gives
$$c(g,h)+c(gh,k)=g\cdot c(h,k)+c(g,hk).$$
and $c(1,g)=c(g,1)=0$, called normalization. On replacing the section by $\sigma'(g)=i(u(g))\sigma(g)$, 

> continued in proofs/imp.h2-extensions.en.3.md
