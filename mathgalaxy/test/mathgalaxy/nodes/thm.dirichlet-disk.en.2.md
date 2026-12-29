# Existence and uniqueness for the Dirichlet problem on a disk　`thm.dirichlet-disk`
English entry · root `../`
[in graph](../#n=thm.dirichlet-disk)　·　[Chinese page (authoritative)](./thm.dirichlet-disk.md)

Let $r > 0$, and let $b$ be a continuous real-valued function on the circle $|\zeta| = r$. On the closed disk $|z| \le r$ there exists a unique continuous real-valued function $h$ that is harmonic in the open disk $|z| < r$ and equals $b$ on the boundary circle. When $|z| < r$,

$$h(z) = \frac{1}{2\pi}\int_0^{2\pi} \frac{r^2 - |z|^2}{|r e^{i\theta} - z|^2}\, b(r e^{i\theta})\,\mathrm{d}\theta.$$

## Notes · **draft**
A disk centered at $a$ reduces to this case by translation $z\mapsto z-a$. The value of the solution at the center is the circle average of the boundary data $b$.

> continued in nodes/thm.dirichlet-disk.en.3.md
