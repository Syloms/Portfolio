import SectionHeading from "./SectionHeadings";

type Evidence = {
  src: string; // path under /public, e.g. "/writeups/q1-conversations.png"
  alt: string;
  caption?: string;
};

type Details = {
  challenge: string;
  approach: string[];
  commands?: string;
  images?: Evidence[];
  takeaway: string;
};

type Entry = {
  id: string;
  title: string;
  category: string;
  summary: string;
  tags: string[];
  href?: string;
  tools?: string[];
  details?: Details;
};

const entries: Entry[] = [
  {
    id: "LOG-001",
    title: "Cargo — Peer-to-Peer Car Rental App",
    category: "dev project",
    summary:
      "Capstone project: a peer-to-peer car rental app where owners can list their vehicles and renters can book them. Built with Flutter and Dart across mobile and desktop targets, with a separate web-based admin panel for managing the platform. The repo also includes a documented list of the system's limitations and an admin Q&A.",
    tags: ["flutter", "dart", "capstone", "admin-panel"],
    href: "https://github.com/Syloms/Cargo",
  },
  {
    id: "LOG-002",
    title: "Pastil POS",
    category: "dev project",
    summary:
      "Offline-first point-of-sale app for a small pastil business. It handles ordering, cash and GCash payments, a kitchen display, menu and ingredient costing, and daily sales reports. Built with Flutter, Riverpod, a local SQLite (Drift) database and Supabase sync. Access is PIN-based with owner, cashier and kitchen roles, and PINs are stored as SHA-256 hashes instead of plain text.",
    tags: ["flutter", "dart", "supabase", "riverpod", "offline-first"],
    href: "https://github.com/Syloms/Pastil",
  },
  {
    id: "LOG-003",
    title: "picoCTF — Information",
    category: "CTF write-up",
    summary:
      "Forensics warm-up: a plain-looking JPEG whose flag is hidden in its metadata, base64-encoded.",
    tags: ["picoCTF", "forensics", "metadata", "base64"],
    tools: ["exiftool", "strings", "base64"],
    details: {
      challenge:
        "Given a single image file (cat.jpg) and a hint that files can be changed in a secret way, find the flag.",
      approach: [
        "Ran file and strings on the image first, looking for any readable flag text. Nothing useful turned up, which suggested the data was encoded rather than stored in plain sight.",
        "Dumped the metadata with exiftool. Most fields were ordinary, but the License field held a long string that did not look like a real license.",
        "The string used only letters, digits, and no odd symbols, which is typical of base64. Decoding it from the terminal revealed the flag.",
      ],
      commands: `exiftool cat.jpg
echo "<License value>" | base64 -d`,
      takeaway:
        "Metadata is part of a file and can carry hidden data. Checking it with exiftool should be a default early step, and recognising base64 on sight saves time.",
    },
  },
  {
    id: "LOG-004",
    title: "picoCTF — Glory of the Garden",
    category: "CTF write-up",
    summary:
      "Forensics: a flag hidden inside an ordinary-looking garden photo, recoverable by looking at the raw bytes.",
    tags: ["picoCTF", "forensics", "strings", "hex"],
    tools: ["strings", "grep", "hexdump / hex editor"],
    details: {
      challenge:
        "Given an image (garden.jpg) and the prompt that this is a lovely garden but something might be hiding in it.",
      approach: [
        "Opened the image normally to confirm there was nothing visible. The flag was not in the picture itself.",
        "Since an image file is just bytes, I searched those bytes for printable text with strings and filtered the output for the flag prefix.",
        "The flag was stored as readable text appended to the file's data, so it showed up immediately. A hex editor shows the same thing and lets you see where the extra data sits relative to the image.",
      ],
      commands: `strings garden.jpg | grep -i pico
# or inspect the tail of the file
xxd garden.jpg | tail`,
      takeaway:
        "Image viewers ignore data that is not part of the image format, so extra content can ride along unnoticed. strings plus grep is a quick first pass before heavier tools.",
    },
  },
  {
    id: "LOG-005",
    title: "picoCTF — Packets Primer",
    category: "CTF write-up",
    summary:
      "Network forensics: reading a tiny packet capture in Wireshark and cleaning up the flag found in a packet's payload.",
    tags: ["picoCTF", "forensics", "wireshark", "pcap"],
    tools: ["Wireshark", "strings", "tr"],
    details: {
      challenge:
        "Given a packet capture file (.pcap) and told to use packet analysis software to find the flag.",
      approach: [
        "Opened the capture in Wireshark. It contained only a handful of packets, mostly ARP and TCP, so no display filters were needed.",
        "Inspecting the packets one by one, the payload bytes of one early packet contained the flag as readable text, with a space between every character.",
        "Copied it out and removed the spaces to get a valid flag. The same result comes from running strings on the pcap and stripping spaces with tr.",
      ],
      commands: `strings network-dump.flag.pcap | grep "p i c o" | tr -d ' '`,
      takeaway:
        "For small captures, just read the packets. Wireshark's packet bytes pane shows the payload as ASCII, and strings is a fast cross-check. Always look at the formatting of what you find, since the flag may need cleaning up.",
    },
  },
  {
    id: "LOG-006",
    title: "picoCTF — Sleuthkit Intro",
    category: "CTF write-up",
    summary:
      "First look at disk forensics: reading a disk image's partition table with mmls and answering a question from a remote checker.",
    tags: ["picoCTF", "forensics", "sleuthkit", "mmls"],
    tools: ["gunzip", "mmls (The Sleuth Kit)", "netcat"],
    details: {
      challenge:
        "Given a compressed disk image, find the size of the Linux partition, then submit it to a remote checker service to receive the flag.",
      approach: [
        "Decompressed the image with gunzip, since it arrived as a .gz file.",
        "Ran mmls on the image to print its partition layout. The output lists each partition with start, end, and length, all in sectors, plus a description.",
        "Found the row described as Linux (0x83) and took the value from its Length column. Connected to the checker with netcat, entered that number in sectors, and the service returned the flag.",
      ],
      commands: `gunzip disk.img.gz
mmls disk.img
nc <checker host> <port>`,
      takeaway:
        "mmls is the starting point for any disk image. Note that its offsets and lengths are in sectors, not bytes, and later Sleuth Kit tools need those offsets.",
    },
  },
  {
    id: "LOG-007",
    title: "picoCTF — Disk, disk, sleuth! II",
    category: "CTF write-up",
    summary:
      "Disk forensics: locating a named file inside a Linux partition with fls and extracting it by inode with icat.",
    tags: ["picoCTF", "forensics", "sleuthkit", "fls", "icat"],
    tools: ["gunzip", "mmls", "fls", "icat"],
    details: {
      challenge:
        "Given a disk image, find the flag stored in a file named down-at-the-bottom.txt.",
      approach: [
        "Decompressed the image, then ran mmls to find the Linux partition and note its starting sector, which became the offset for every later command.",
        "Listed the partition recursively with fls and filtered for the filename. Each entry shows an inode number, and that number identifies the file.",
        "Extracted the file's contents with icat using the same offset and the inode. The flag was printed as ASCII art, with one character per bubble, so I read the characters off in order.",
        "A second route is to boot the image in QEMU and search the filesystem, but the Sleuth Kit approach is faster and teaches the tools.",
      ],
      commands: `gunzip dds2-alpine.flag.img.gz
mmls dds2-alpine.flag.img
fls -r -o <offset> dds2-alpine.flag.img | grep down-at-the-bottom
icat -o <offset> dds2-alpine.flag.img <inode>`,
      takeaway:
        "The workflow of mmls for the offset, fls to find files and inodes, and icat to read them is the core of Sleuth Kit usage. Recursive listing plus grep turns a huge filesystem into a quick lookup.",
    },
  },
  {
    id: "LOG-008",
    title: "picoCTF — Sleuthkit Apprentice",
    category: "CTF write-up",
    summary:
      "Disk forensics with multiple partitions: finding the real root filesystem and reading a flag from a file left behind next to a damaged one.",
    tags: ["picoCTF", "forensics", "sleuthkit", "deleted-files"],
    tools: ["gunzip", "mmls", "fls", "icat"],
    details: {
      challenge:
        "Given a larger disk image with several partitions, find the flag somewhere in its filesystem.",
      approach: [
        "Decompressed the image and ran mmls. This time there were several partitions, including more than one marked Linux, so the first job was working out which one held the actual system files.",
        "Ran fls against each Linux partition offset. One of them showed a normal root layout (directories like home, etc, usr, and root), so that was the one to explore.",
        "Listed the filesystem recursively and looked through the root user's folders. A custom folder held two similar flag files. The plain flag.txt was unusable because its data had been deleted or overwritten, but the other file, flag.uni.txt, was intact.",
        "Read the intact file with icat using its inode and the partition offset to get the flag.",
      ],
      commands: `gunzip disk.flag.img.gz
mmls disk.flag.img
fls -r -o <offset> disk.flag.img
icat -o <offset> disk.flag.img <inode of the intact file>`,
      takeaway:
        "When there are several partitions, test each offset instead of assuming. Deleted files can leave entries whose inodes are reused, so when one file gives nothing, check for similarly named siblings.",
    },
  },
  {
    id: "LOG-009",
    title: "CyberDefenders — TeamCity Webshell PCAP",
    category: "CTF write-up",
    summary:
      "Network forensics: a packet capture of an attacker exploiting a JetBrains TeamCity server, uploading a webshell as a plugin, and escaping to the host through Docker. I rebuilt the attack timeline in Wireshark from the first authentication bypass request to the final container escape.",
    tags: ["CyberDefenders", "network-forensics", "wireshark", "teamcity", "CVE-2024-27198", "mitre-attack"],
    tools: ["Wireshark", "CyberChef", "NVD", "MITRE ATT&CK"],
    details: {
      challenge:
        "Given a PCAP from a compromised web server, identify the entry point, the attacker's tools and techniques, and the extent of the compromise across nine questions.",
      approach: [
        "Attacker IP (23.158.56.196): Statistics → Conversations (IPv4) showed one external host dominating traffic to the server. I confirmed it by behavior, since it sent the exploit requests and the plugin upload.",
        "Server version (2023.11.3): the Server header was empty, so I followed the HTTP stream of GET /hax?jsp=/app/rest/server;.jsp. The XML response carries the version in its server tag.",
        "CVE (CVE-2024-27198): TeamCity before 2023.11.4 has an authentication bypass. The attacker's path, a made-up page plus a jsp parameter ending in ;.jsp, is the known signature, and it reached protected REST endpoints without logging in.",
        "Basic Auth credentials: filter on http.authbasic from the attacker, add the decoded Credentials line as a column, then check each response. A 401 means the login failed and a 2xx means it worked, so only the 2xx one counts.",
        "Webshell upload (NSt8bHTg.zip): a multipart POST to /admin/pluginUpload.html, authenticated with a Bearer token the attacker had just created through the REST API. The ZIP is a TeamCity plugin that contains a JSP shell, later called at /plugins/NSt8bHTg/NSt8bHTg.jsp.",
        "First command time: filter POST requests to the .jsp path, sort by time, and switch the time display to UTC. The earliest POST after the upload (about 08:03:06 UTC on 2024-06-30) is the first command.",
        "Tampered credentials (a1l4m:youarecompromised): a POST to the shell carried a urlencoded cmd value that echoed new credentials into a Creds file under /tmp. Wireshark decodes the body in the packet details.",
        "MITRE technique (T1565.001, Stored Data Manipulation): the Data Manipulation family has stored, transmitted, and runtime sub-techniques. Overwriting a file on disk changes data at rest, so it is stored.",
        "Host escape (docker run --rm -it -v /:/host ubuntu chroot /host): a later POST to the shell mounted the host root filesystem into a container and chrooted into it, which gives root-level control of the host.",
      ],
      commands: `ip.src == 23.158.56.196 && http.request
frame contains "/app/rest/server"
ip.src == 23.158.56.196 && http.authbasic
http.request.method == "POST" && http.request.uri contains "pluginUpload"
ip.src == 23.158.56.196 && http.request.method == "POST" && http.request.uri contains ".jsp"`,
      images: [
        {
          src: "/writeups/q1-conversations.png",
          alt: "Wireshark Conversations window listing IPv4 hosts with 23.158.56.196 highlighted",
          caption: "Q1 — Conversations view, attacker candidate",
        },
        {
          src: "/writeups/q2-server-version.png",
          alt: "HTTP stream showing the TeamCity server XML with version 2023.11.3 highlighted",
          caption: "Q2 — version in the REST response body",
        },
        {
          src: "/writeups/q5-plugin-upload.png",
          alt: "HTTP stream showing a multipart POST to /admin/pluginUpload.html uploading NSt8bHTg.zip",
          caption: "Q5 — plugin upload carrying the JSP shell",
        },
        {
          src: "/writeups/q7-creds-write.png",
          alt: "Packet details showing a cmd value that writes new credentials into a Creds file",
          caption: "Q7 — credentials file overwritten",
        },
        {
          src: "/writeups/q8-mitre-t1565.png",
          alt: "MITRE ATT&CK page for Data Manipulation T1565 with its three sub-techniques",
          caption: "Q8 — T1565 sub-techniques",
        },
        {
          src: "/writeups/q9-docker-chroot.png",
          alt: "Packet details showing cmd=docker run --rm -it -v /:/host ubuntu chroot /host",
          caption: "Q9 — container escape command",
        },
      ],
      takeaway:
        "The whole attack is visible in plain HTTP: bypass, token, plugin upload, shell, host escape. Start from Conversations, then follow one attacker IP through the requests in time order. A filter that returns nothing usually means the wrong direction or a port Wireshark did not decode as HTTP.",
    },
  },
];

export default function Log() {
  return (
    <section id="log" className="border-b border-border px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="01.2" label="log" meta={`${entries.length} entries`} />
        <div className="space-y-4">
          {entries.map((e) => (
            <article
              key={e.id}
              className="rounded-lg border border-border bg-panel p-6 transition-colors hover:border-amber/50"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-muted">{e.id}</span>
                  <span className="rounded border border-border px-2 py-0.5 font-mono text-xs text-muted">
                    {e.category}
                  </span>
                </div>
                {e.href && (
                  <a
                    href={e.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs text-amber transition-colors hover:text-teal"
                  >
                    view repo →
                  </a>
                )}
              </div>
              <h3 className="mb-2 font-mono text-lg text-ink">{e.title}</h3>
              <p className="mb-4 text-sm text-ink/80">{e.summary}</p>

              {e.tools && (
                <p className="mb-4 font-mono text-xs text-muted">
                  tools: <span className="text-ink/80">{e.tools.join(" · ")}</span>
                </p>
              )}

              {e.details && (
                <details className="group mb-4 rounded border border-border bg-bg/40">
                  <summary className="cursor-pointer select-none px-4 py-2 font-mono text-xs text-amber transition-colors hover:text-teal">
                    read write-up
                  </summary>
                  <div className="space-y-4 border-t border-border px-4 py-4 text-sm text-ink/90">
                    <div>
                      <p className="mb-1 font-mono text-xs uppercase tracking-wide text-teal">
                        challenge
                      </p>
                      <p>{e.details.challenge}</p>
                    </div>
                    <div>
                      <p className="mb-1 font-mono text-xs uppercase tracking-wide text-teal">
                        approach
                      </p>
                      <ol className="list-decimal space-y-2 pl-5">
                        {e.details.approach.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>
                    {e.details.commands && (
                      <div>
                        <p className="mb-1 font-mono text-xs uppercase tracking-wide text-teal">
                          commands
                        </p>
                        <pre className="overflow-x-auto rounded border border-border bg-bg p-3 font-mono text-xs text-ink">
                          {e.details.commands}
                        </pre>
                      </div>
                    )}
                    {e.details.images && (
                      <div>
                        <p className="mb-2 font-mono text-xs uppercase tracking-wide text-teal">
                          evidence
                        </p>
                        <div className="grid gap-4 sm:grid-cols-2">
                          {e.details.images.map((img) => (
                            <figure key={img.src}>
                              <a href={img.src} target="_blank" rel="noreferrer">
                                <img
                                  src={img.src}
                                  alt={img.alt}
                                  loading="lazy"
                                  className="w-full rounded border border-border"
                                />
                              </a>
                              {img.caption && (
                                <figcaption className="mt-1 font-mono text-xs text-muted">
                                  {img.caption}
                                </figcaption>
                              )}
                            </figure>
                          ))}
                        </div>
                      </div>
                    )}
                    <div>
                      <p className="mb-1 font-mono text-xs uppercase tracking-wide text-teal">
                        takeaway
                      </p>
                      <p>{e.details.takeaway}</p>
                    </div>
                  </div>
                </details>
              )}

              <div className="flex flex-wrap gap-2">
                {e.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-teal"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}