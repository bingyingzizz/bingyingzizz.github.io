# imp.bounded-injective-replacement · implication · draft translation

Suppose $K^n=0$ holds for $n<m$. Construct $f:K\to I$, require $I^n=0$ for $n<m$, and write $C^j=K^{j+1}\oplus I^j$. Starting from $n=m$, we already know $D^{n-2}:C^{n-2}\to C^{n-1}$, initially the zero map. Embed its cokernel into an injective object $I^n$, writing the resulting composite as $(f^n,d_I^{n-1}):K^n\oplus I^{n-1}\to I^n$. Set
$$D^{n-1}(x,y)=(-d_K^nx,f^nx+d_I^{n-1}y).$$
The first component annihilates the image of the previous differential because of $d_K^2=0$. The kernel of the second component is the kernel of the cokernel of the preceding differential, which is exactly its image by `prop.image-kernel-cokernel`. Thus $D^{n-1}D^{n-2}=0$ and the resulting sequence is exact at 

> continued in proofs/imp.bounded-injective-replacement.en.3.md
