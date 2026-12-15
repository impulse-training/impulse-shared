import { z } from "zod";
import { supportGroupPermissionsSchema, supportGroupNotificationPreferencesSchema } from "./supportGroupPermissions";
export type { SupportGroupPermissions, SupportGroupNotificationPreferences, } from "./supportGroupPermissions";
export { supportGroupPermissionsSchema, supportGroupNotificationPreferencesSchema, };
export declare const supportGroupMemberSchema: z.ZodObject<{
    userId: z.ZodString;
    userProfile: z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        invitationCode: z.ZodString;
        emojiId: z.ZodOptional<z.ZodObject<{
            emoji: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            emoji: string;
        }, {
            emoji: string;
        }>>;
    }, "strip", z.ZodTypeAny, {
        invitationCode: string;
        id?: string | undefined;
        emojiId?: {
            emoji: string;
        } | undefined;
    }, {
        invitationCode: string;
        id?: string | undefined;
        emojiId?: {
            emoji: string;
        } | undefined;
    }>;
    permissions: z.ZodOptional<z.ZodObject<{
        dayOutcomes: z.ZodDefault<z.ZodBoolean>;
        impulseMoments: z.ZodDefault<z.ZodBoolean>;
        summary: z.ZodDefault<z.ZodBoolean>;
        sessions: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        summary: boolean;
        dayOutcomes: boolean;
        impulseMoments: boolean;
        sessions: boolean;
    }, {
        summary?: boolean | undefined;
        dayOutcomes?: boolean | undefined;
        impulseMoments?: boolean | undefined;
        sessions?: boolean | undefined;
    }>>;
    notificationPreferences: z.ZodOptional<z.ZodObject<{
        messages: z.ZodDefault<z.ZodBoolean>;
        plan: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        plan: boolean;
        messages: boolean;
    }, {
        plan?: boolean | undefined;
        messages?: boolean | undefined;
    }>>;
    currentStreak: z.ZodOptional<z.ZodObject<{
        streakStart: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        color: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        color: string;
        streakStart?: import("../types").Timestamp | undefined;
    }, {
        color: string;
        streakStart?: import("../types").Timestamp | undefined;
    }>>;
    joinedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
    role: z.ZodOptional<z.ZodEnum<["supported", "supporter"]>>;
    displayName: z.ZodOptional<z.ZodString>;
    messagePrompts: z.ZodOptional<z.ZodObject<{
        remindedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        freshPromptAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
    }, "strip", z.ZodTypeAny, {
        remindedAt?: import("../types").Timestamp | undefined;
        freshPromptAt?: import("../types").Timestamp | undefined;
    }, {
        remindedAt?: import("../types").Timestamp | undefined;
        freshPromptAt?: import("../types").Timestamp | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    userId: string;
    userProfile: {
        invitationCode: string;
        id?: string | undefined;
        emojiId?: {
            emoji: string;
        } | undefined;
    };
    currentStreak?: {
        color: string;
        streakStart?: import("../types").Timestamp | undefined;
    } | undefined;
    role?: "supported" | "supporter" | undefined;
    permissions?: {
        summary: boolean;
        dayOutcomes: boolean;
        impulseMoments: boolean;
        sessions: boolean;
    } | undefined;
    notificationPreferences?: {
        plan: boolean;
        messages: boolean;
    } | undefined;
    joinedAt?: import("../types").Timestamp | undefined;
    displayName?: string | undefined;
    messagePrompts?: {
        remindedAt?: import("../types").Timestamp | undefined;
        freshPromptAt?: import("../types").Timestamp | undefined;
    } | undefined;
}, {
    userId: string;
    userProfile: {
        invitationCode: string;
        id?: string | undefined;
        emojiId?: {
            emoji: string;
        } | undefined;
    };
    currentStreak?: {
        color: string;
        streakStart?: import("../types").Timestamp | undefined;
    } | undefined;
    role?: "supported" | "supporter" | undefined;
    permissions?: {
        summary?: boolean | undefined;
        dayOutcomes?: boolean | undefined;
        impulseMoments?: boolean | undefined;
        sessions?: boolean | undefined;
    } | undefined;
    notificationPreferences?: {
        plan?: boolean | undefined;
        messages?: boolean | undefined;
    } | undefined;
    joinedAt?: import("../types").Timestamp | undefined;
    displayName?: string | undefined;
    messagePrompts?: {
        remindedAt?: import("../types").Timestamp | undefined;
        freshPromptAt?: import("../types").Timestamp | undefined;
    } | undefined;
}>;
export declare const supportGroupTypeSchema: z.ZodEnum<["system", "social", "coach", "onboarding", "supporters", "alignment"]>;
export type SupportGroupType = z.infer<typeof supportGroupTypeSchema>;
export declare const supportGroupSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    type: z.ZodDefault<z.ZodEnum<["system", "social", "coach", "onboarding", "supporters", "alignment"]>>;
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    ownerId: z.ZodString;
    coverPhoto: z.ZodOptional<z.ZodObject<{
        createdAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        updatedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        uri: z.ZodString;
        storagePath: z.ZodString;
        contentType: z.ZodString;
        title: z.ZodOptional<z.ZodString>;
        sizeBytes: z.ZodOptional<z.ZodNumber>;
        metadata: z.ZodOptional<z.ZodObject<{
            width: z.ZodOptional<z.ZodNumber>;
            height: z.ZodOptional<z.ZodNumber>;
            durationMs: z.ZodOptional<z.ZodNumber>;
            transcript: z.ZodOptional<z.ZodString>;
            lyrics: z.ZodOptional<z.ZodString>;
            lyricsAlignment: z.ZodOptional<z.ZodObject<{
                words: z.ZodArray<z.ZodObject<{
                    text: z.ZodString;
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    text: string;
                    startS: number;
                    endS: number;
                }, {
                    text: string;
                    startS: number;
                    endS: number;
                }>, "many">;
                lines: z.ZodArray<z.ZodObject<{
                    text: z.ZodString;
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    wordStart: z.ZodNumber;
                    wordEnd: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }, {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }>, "many">;
            }, "strip", z.ZodTypeAny, {
                words: {
                    text: string;
                    startS: number;
                    endS: number;
                }[];
                lines: {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }[];
            }, {
                words: {
                    text: string;
                    startS: number;
                    endS: number;
                }[];
                lines: {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }[];
            }>>;
            meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                db: z.ZodNumber;
                timestampMs: z.ZodOptional<z.ZodNumber>;
            }, "strip", z.ZodTypeAny, {
                db: number;
                timestampMs?: number | undefined;
            }, {
                db: number;
                timestampMs?: number | undefined;
            }>, "many">>;
        }, "strip", z.ZodTypeAny, {
            width?: number | undefined;
            height?: number | undefined;
            durationMs?: number | undefined;
            transcript?: string | undefined;
            lyrics?: string | undefined;
            lyricsAlignment?: {
                words: {
                    text: string;
                    startS: number;
                    endS: number;
                }[];
                lines: {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }[];
            } | undefined;
            meterings?: {
                db: number;
                timestampMs?: number | undefined;
            }[] | undefined;
        }, {
            width?: number | undefined;
            height?: number | undefined;
            durationMs?: number | undefined;
            transcript?: string | undefined;
            lyrics?: string | undefined;
            lyricsAlignment?: {
                words: {
                    text: string;
                    startS: number;
                    endS: number;
                }[];
                lines: {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }[];
            } | undefined;
            meterings?: {
                db: number;
                timestampMs?: number | undefined;
            }[] | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        uri: string;
        storagePath: string;
        contentType: string;
        createdAt?: import("../types").Timestamp | undefined;
        updatedAt?: import("../types").Timestamp | undefined;
        title?: string | undefined;
        sizeBytes?: number | undefined;
        metadata?: {
            width?: number | undefined;
            height?: number | undefined;
            durationMs?: number | undefined;
            transcript?: string | undefined;
            lyrics?: string | undefined;
            lyricsAlignment?: {
                words: {
                    text: string;
                    startS: number;
                    endS: number;
                }[];
                lines: {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }[];
            } | undefined;
            meterings?: {
                db: number;
                timestampMs?: number | undefined;
            }[] | undefined;
        } | undefined;
    }, {
        uri: string;
        storagePath: string;
        contentType: string;
        createdAt?: import("../types").Timestamp | undefined;
        updatedAt?: import("../types").Timestamp | undefined;
        title?: string | undefined;
        sizeBytes?: number | undefined;
        metadata?: {
            width?: number | undefined;
            height?: number | undefined;
            durationMs?: number | undefined;
            transcript?: string | undefined;
            lyrics?: string | undefined;
            lyricsAlignment?: {
                words: {
                    text: string;
                    startS: number;
                    endS: number;
                }[];
                lines: {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }[];
            } | undefined;
            meterings?: {
                db: number;
                timestampMs?: number | undefined;
            }[] | undefined;
        } | undefined;
    }>>;
    membersById: z.ZodRecord<z.ZodString, z.ZodObject<{
        userId: z.ZodString;
        userProfile: z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            invitationCode: z.ZodString;
            emojiId: z.ZodOptional<z.ZodObject<{
                emoji: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                emoji: string;
            }, {
                emoji: string;
            }>>;
        }, "strip", z.ZodTypeAny, {
            invitationCode: string;
            id?: string | undefined;
            emojiId?: {
                emoji: string;
            } | undefined;
        }, {
            invitationCode: string;
            id?: string | undefined;
            emojiId?: {
                emoji: string;
            } | undefined;
        }>;
        permissions: z.ZodOptional<z.ZodObject<{
            dayOutcomes: z.ZodDefault<z.ZodBoolean>;
            impulseMoments: z.ZodDefault<z.ZodBoolean>;
            summary: z.ZodDefault<z.ZodBoolean>;
            sessions: z.ZodDefault<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            summary: boolean;
            dayOutcomes: boolean;
            impulseMoments: boolean;
            sessions: boolean;
        }, {
            summary?: boolean | undefined;
            dayOutcomes?: boolean | undefined;
            impulseMoments?: boolean | undefined;
            sessions?: boolean | undefined;
        }>>;
        notificationPreferences: z.ZodOptional<z.ZodObject<{
            messages: z.ZodDefault<z.ZodBoolean>;
            plan: z.ZodDefault<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            plan: boolean;
            messages: boolean;
        }, {
            plan?: boolean | undefined;
            messages?: boolean | undefined;
        }>>;
        currentStreak: z.ZodOptional<z.ZodObject<{
            streakStart: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            color: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            color: string;
            streakStart?: import("../types").Timestamp | undefined;
        }, {
            color: string;
            streakStart?: import("../types").Timestamp | undefined;
        }>>;
        joinedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        role: z.ZodOptional<z.ZodEnum<["supported", "supporter"]>>;
        displayName: z.ZodOptional<z.ZodString>;
        messagePrompts: z.ZodOptional<z.ZodObject<{
            remindedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            freshPromptAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        }, "strip", z.ZodTypeAny, {
            remindedAt?: import("../types").Timestamp | undefined;
            freshPromptAt?: import("../types").Timestamp | undefined;
        }, {
            remindedAt?: import("../types").Timestamp | undefined;
            freshPromptAt?: import("../types").Timestamp | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        userId: string;
        userProfile: {
            invitationCode: string;
            id?: string | undefined;
            emojiId?: {
                emoji: string;
            } | undefined;
        };
        currentStreak?: {
            color: string;
            streakStart?: import("../types").Timestamp | undefined;
        } | undefined;
        role?: "supported" | "supporter" | undefined;
        permissions?: {
            summary: boolean;
            dayOutcomes: boolean;
            impulseMoments: boolean;
            sessions: boolean;
        } | undefined;
        notificationPreferences?: {
            plan: boolean;
            messages: boolean;
        } | undefined;
        joinedAt?: import("../types").Timestamp | undefined;
        displayName?: string | undefined;
        messagePrompts?: {
            remindedAt?: import("../types").Timestamp | undefined;
            freshPromptAt?: import("../types").Timestamp | undefined;
        } | undefined;
    }, {
        userId: string;
        userProfile: {
            invitationCode: string;
            id?: string | undefined;
            emojiId?: {
                emoji: string;
            } | undefined;
        };
        currentStreak?: {
            color: string;
            streakStart?: import("../types").Timestamp | undefined;
        } | undefined;
        role?: "supported" | "supporter" | undefined;
        permissions?: {
            summary?: boolean | undefined;
            dayOutcomes?: boolean | undefined;
            impulseMoments?: boolean | undefined;
            sessions?: boolean | undefined;
        } | undefined;
        notificationPreferences?: {
            plan?: boolean | undefined;
            messages?: boolean | undefined;
        } | undefined;
        joinedAt?: import("../types").Timestamp | undefined;
        displayName?: string | undefined;
        messagePrompts?: {
            remindedAt?: import("../types").Timestamp | undefined;
            freshPromptAt?: import("../types").Timestamp | undefined;
        } | undefined;
    }>>;
    memberIds: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    unreadMessageCountsById: z.ZodRecord<z.ZodString, z.ZodNumber>;
    image: z.ZodOptional<z.ZodObject<{
        createdAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        updatedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
        uri: z.ZodString;
        storagePath: z.ZodString;
        contentType: z.ZodString;
        title: z.ZodOptional<z.ZodString>;
        sizeBytes: z.ZodOptional<z.ZodNumber>;
        metadata: z.ZodOptional<z.ZodObject<{
            width: z.ZodOptional<z.ZodNumber>;
            height: z.ZodOptional<z.ZodNumber>;
            durationMs: z.ZodOptional<z.ZodNumber>;
            transcript: z.ZodOptional<z.ZodString>;
            lyrics: z.ZodOptional<z.ZodString>;
            lyricsAlignment: z.ZodOptional<z.ZodObject<{
                words: z.ZodArray<z.ZodObject<{
                    text: z.ZodString;
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    text: string;
                    startS: number;
                    endS: number;
                }, {
                    text: string;
                    startS: number;
                    endS: number;
                }>, "many">;
                lines: z.ZodArray<z.ZodObject<{
                    text: z.ZodString;
                    startS: z.ZodNumber;
                    endS: z.ZodNumber;
                    wordStart: z.ZodNumber;
                    wordEnd: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }, {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }>, "many">;
            }, "strip", z.ZodTypeAny, {
                words: {
                    text: string;
                    startS: number;
                    endS: number;
                }[];
                lines: {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }[];
            }, {
                words: {
                    text: string;
                    startS: number;
                    endS: number;
                }[];
                lines: {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }[];
            }>>;
            meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                db: z.ZodNumber;
                timestampMs: z.ZodOptional<z.ZodNumber>;
            }, "strip", z.ZodTypeAny, {
                db: number;
                timestampMs?: number | undefined;
            }, {
                db: number;
                timestampMs?: number | undefined;
            }>, "many">>;
        }, "strip", z.ZodTypeAny, {
            width?: number | undefined;
            height?: number | undefined;
            durationMs?: number | undefined;
            transcript?: string | undefined;
            lyrics?: string | undefined;
            lyricsAlignment?: {
                words: {
                    text: string;
                    startS: number;
                    endS: number;
                }[];
                lines: {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }[];
            } | undefined;
            meterings?: {
                db: number;
                timestampMs?: number | undefined;
            }[] | undefined;
        }, {
            width?: number | undefined;
            height?: number | undefined;
            durationMs?: number | undefined;
            transcript?: string | undefined;
            lyrics?: string | undefined;
            lyricsAlignment?: {
                words: {
                    text: string;
                    startS: number;
                    endS: number;
                }[];
                lines: {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }[];
            } | undefined;
            meterings?: {
                db: number;
                timestampMs?: number | undefined;
            }[] | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        uri: string;
        storagePath: string;
        contentType: string;
        createdAt?: import("../types").Timestamp | undefined;
        updatedAt?: import("../types").Timestamp | undefined;
        title?: string | undefined;
        sizeBytes?: number | undefined;
        metadata?: {
            width?: number | undefined;
            height?: number | undefined;
            durationMs?: number | undefined;
            transcript?: string | undefined;
            lyrics?: string | undefined;
            lyricsAlignment?: {
                words: {
                    text: string;
                    startS: number;
                    endS: number;
                }[];
                lines: {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }[];
            } | undefined;
            meterings?: {
                db: number;
                timestampMs?: number | undefined;
            }[] | undefined;
        } | undefined;
    }, {
        uri: string;
        storagePath: string;
        contentType: string;
        createdAt?: import("../types").Timestamp | undefined;
        updatedAt?: import("../types").Timestamp | undefined;
        title?: string | undefined;
        sizeBytes?: number | undefined;
        metadata?: {
            width?: number | undefined;
            height?: number | undefined;
            durationMs?: number | undefined;
            transcript?: string | undefined;
            lyrics?: string | undefined;
            lyricsAlignment?: {
                words: {
                    text: string;
                    startS: number;
                    endS: number;
                }[];
                lines: {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }[];
            } | undefined;
            meterings?: {
                db: number;
                timestampMs?: number | undefined;
            }[] | undefined;
        } | undefined;
    }>>;
    isPublic: z.ZodOptional<z.ZodBoolean>;
    isTemplate: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
    inviteCode: z.ZodOptional<z.ZodString>;
    lastMessage: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        createdAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
        updatedAt: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
        userId: z.ZodString;
        timestamp: z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>;
        dateString: z.ZodString;
        sessionId: z.ZodString;
        tacticId: z.ZodOptional<z.ZodString>;
        behaviorIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        impulseId: z.ZodOptional<z.ZodString>;
        respondingToLogId: z.ZodOptional<z.ZodString>;
        isDisplayable: z.ZodLiteral<true>;
        data: z.ZodObject<{
            message: z.ZodAny;
        }, "strip", z.ZodTypeAny, {
            message?: any;
        }, {
            message?: any;
        }>;
        voice: z.ZodOptional<z.ZodObject<{
            callLogId: z.ZodString;
            interrupted: z.ZodOptional<z.ZodBoolean>;
            backfilled: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            callLogId: string;
            interrupted?: boolean | undefined;
            backfilled?: boolean | undefined;
        }, {
            callLogId: string;
            interrupted?: boolean | undefined;
            backfilled?: boolean | undefined;
        }>>;
    } & {
        type: z.ZodLiteral<"user_message">;
        audioAttachment: z.ZodOptional<z.ZodObject<{
            createdAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            updatedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
            uri: z.ZodString;
            storagePath: z.ZodString;
            contentType: z.ZodString;
            title: z.ZodOptional<z.ZodString>;
            sizeBytes: z.ZodOptional<z.ZodNumber>;
            metadata: z.ZodOptional<z.ZodObject<{
                width: z.ZodOptional<z.ZodNumber>;
                height: z.ZodOptional<z.ZodNumber>;
                durationMs: z.ZodOptional<z.ZodNumber>;
                transcript: z.ZodOptional<z.ZodString>;
                lyrics: z.ZodOptional<z.ZodString>;
                lyricsAlignment: z.ZodOptional<z.ZodObject<{
                    words: z.ZodArray<z.ZodObject<{
                        text: z.ZodString;
                        startS: z.ZodNumber;
                        endS: z.ZodNumber;
                    }, "strip", z.ZodTypeAny, {
                        text: string;
                        startS: number;
                        endS: number;
                    }, {
                        text: string;
                        startS: number;
                        endS: number;
                    }>, "many">;
                    lines: z.ZodArray<z.ZodObject<{
                        text: z.ZodString;
                        startS: z.ZodNumber;
                        endS: z.ZodNumber;
                        wordStart: z.ZodNumber;
                        wordEnd: z.ZodNumber;
                    }, "strip", z.ZodTypeAny, {
                        text: string;
                        startS: number;
                        endS: number;
                        wordStart: number;
                        wordEnd: number;
                    }, {
                        text: string;
                        startS: number;
                        endS: number;
                        wordStart: number;
                        wordEnd: number;
                    }>, "many">;
                }, "strip", z.ZodTypeAny, {
                    words: {
                        text: string;
                        startS: number;
                        endS: number;
                    }[];
                    lines: {
                        text: string;
                        startS: number;
                        endS: number;
                        wordStart: number;
                        wordEnd: number;
                    }[];
                }, {
                    words: {
                        text: string;
                        startS: number;
                        endS: number;
                    }[];
                    lines: {
                        text: string;
                        startS: number;
                        endS: number;
                        wordStart: number;
                        wordEnd: number;
                    }[];
                }>>;
                meterings: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    db: z.ZodNumber;
                    timestampMs: z.ZodOptional<z.ZodNumber>;
                }, "strip", z.ZodTypeAny, {
                    db: number;
                    timestampMs?: number | undefined;
                }, {
                    db: number;
                    timestampMs?: number | undefined;
                }>, "many">>;
            }, "strip", z.ZodTypeAny, {
                width?: number | undefined;
                height?: number | undefined;
                durationMs?: number | undefined;
                transcript?: string | undefined;
                lyrics?: string | undefined;
                lyricsAlignment?: {
                    words: {
                        text: string;
                        startS: number;
                        endS: number;
                    }[];
                    lines: {
                        text: string;
                        startS: number;
                        endS: number;
                        wordStart: number;
                        wordEnd: number;
                    }[];
                } | undefined;
                meterings?: {
                    db: number;
                    timestampMs?: number | undefined;
                }[] | undefined;
            }, {
                width?: number | undefined;
                height?: number | undefined;
                durationMs?: number | undefined;
                transcript?: string | undefined;
                lyrics?: string | undefined;
                lyricsAlignment?: {
                    words: {
                        text: string;
                        startS: number;
                        endS: number;
                    }[];
                    lines: {
                        text: string;
                        startS: number;
                        endS: number;
                        wordStart: number;
                        wordEnd: number;
                    }[];
                } | undefined;
                meterings?: {
                    db: number;
                    timestampMs?: number | undefined;
                }[] | undefined;
            }>>;
        }, "strip", z.ZodTypeAny, {
            uri: string;
            storagePath: string;
            contentType: string;
            createdAt?: import("../types").Timestamp | undefined;
            updatedAt?: import("../types").Timestamp | undefined;
            title?: string | undefined;
            sizeBytes?: number | undefined;
            metadata?: {
                width?: number | undefined;
                height?: number | undefined;
                durationMs?: number | undefined;
                transcript?: string | undefined;
                lyrics?: string | undefined;
                lyricsAlignment?: {
                    words: {
                        text: string;
                        startS: number;
                        endS: number;
                    }[];
                    lines: {
                        text: string;
                        startS: number;
                        endS: number;
                        wordStart: number;
                        wordEnd: number;
                    }[];
                } | undefined;
                meterings?: {
                    db: number;
                    timestampMs?: number | undefined;
                }[] | undefined;
            } | undefined;
        }, {
            uri: string;
            storagePath: string;
            contentType: string;
            createdAt?: import("../types").Timestamp | undefined;
            updatedAt?: import("../types").Timestamp | undefined;
            title?: string | undefined;
            sizeBytes?: number | undefined;
            metadata?: {
                width?: number | undefined;
                height?: number | undefined;
                durationMs?: number | undefined;
                transcript?: string | undefined;
                lyrics?: string | undefined;
                lyricsAlignment?: {
                    words: {
                        text: string;
                        startS: number;
                        endS: number;
                    }[];
                    lines: {
                        text: string;
                        startS: number;
                        endS: number;
                        wordStart: number;
                        wordEnd: number;
                    }[];
                } | undefined;
                meterings?: {
                    db: number;
                    timestampMs?: number | undefined;
                }[] | undefined;
            } | undefined;
        }>>;
        strategyFor: z.ZodOptional<z.ZodObject<{
            behaviorIds: z.ZodArray<z.ZodString, "many">;
            behaviorNames: z.ZodArray<z.ZodString, "many">;
        }, "strip", z.ZodTypeAny, {
            behaviorIds: string[];
            behaviorNames: string[];
        }, {
            behaviorIds: string[];
            behaviorNames: string[];
        }>>;
    }, "strip", z.ZodTypeAny, {
        createdAt: import("../types").Timestamp;
        updatedAt: import("../types").Timestamp;
        type: "user_message";
        userId: string;
        sessionId: string;
        dateString: string;
        timestamp: import("../types").Timestamp;
        isDisplayable: true;
        data: {
            message?: any;
        };
        id?: string | undefined;
        behaviorIds?: string[] | undefined;
        tacticId?: string | undefined;
        impulseId?: string | undefined;
        respondingToLogId?: string | undefined;
        voice?: {
            callLogId: string;
            interrupted?: boolean | undefined;
            backfilled?: boolean | undefined;
        } | undefined;
        audioAttachment?: {
            uri: string;
            storagePath: string;
            contentType: string;
            createdAt?: import("../types").Timestamp | undefined;
            updatedAt?: import("../types").Timestamp | undefined;
            title?: string | undefined;
            sizeBytes?: number | undefined;
            metadata?: {
                width?: number | undefined;
                height?: number | undefined;
                durationMs?: number | undefined;
                transcript?: string | undefined;
                lyrics?: string | undefined;
                lyricsAlignment?: {
                    words: {
                        text: string;
                        startS: number;
                        endS: number;
                    }[];
                    lines: {
                        text: string;
                        startS: number;
                        endS: number;
                        wordStart: number;
                        wordEnd: number;
                    }[];
                } | undefined;
                meterings?: {
                    db: number;
                    timestampMs?: number | undefined;
                }[] | undefined;
            } | undefined;
        } | undefined;
        strategyFor?: {
            behaviorIds: string[];
            behaviorNames: string[];
        } | undefined;
    }, {
        createdAt: import("../types").Timestamp;
        updatedAt: import("../types").Timestamp;
        type: "user_message";
        userId: string;
        sessionId: string;
        dateString: string;
        timestamp: import("../types").Timestamp;
        isDisplayable: true;
        data: {
            message?: any;
        };
        id?: string | undefined;
        behaviorIds?: string[] | undefined;
        tacticId?: string | undefined;
        impulseId?: string | undefined;
        respondingToLogId?: string | undefined;
        voice?: {
            callLogId: string;
            interrupted?: boolean | undefined;
            backfilled?: boolean | undefined;
        } | undefined;
        audioAttachment?: {
            uri: string;
            storagePath: string;
            contentType: string;
            createdAt?: import("../types").Timestamp | undefined;
            updatedAt?: import("../types").Timestamp | undefined;
            title?: string | undefined;
            sizeBytes?: number | undefined;
            metadata?: {
                width?: number | undefined;
                height?: number | undefined;
                durationMs?: number | undefined;
                transcript?: string | undefined;
                lyrics?: string | undefined;
                lyricsAlignment?: {
                    words: {
                        text: string;
                        startS: number;
                        endS: number;
                    }[];
                    lines: {
                        text: string;
                        startS: number;
                        endS: number;
                        wordStart: number;
                        wordEnd: number;
                    }[];
                } | undefined;
                meterings?: {
                    db: number;
                    timestampMs?: number | undefined;
                }[] | undefined;
            } | undefined;
        } | undefined;
        strategyFor?: {
            behaviorIds: string[];
            behaviorNames: string[];
        } | undefined;
    }>>;
    tacticCount: z.ZodDefault<z.ZodNumber>;
    createdAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
    updatedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
    archivedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
    behaviorTopicIds: z.ZodOptional<z.ZodArray<z.ZodEnum<[string, ...string[]]>, "many">>;
    timezoneOffsets: z.ZodOptional<z.ZodArray<z.ZodNumber, "many">>;
    share: z.ZodOptional<z.ZodObject<{
        recaps: z.ZodDefault<z.ZodBoolean>;
        dayOutcomes: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        dayOutcomes: boolean;
        recaps: boolean;
    }, {
        dayOutcomes?: boolean | undefined;
        recaps?: boolean | undefined;
    }>>;
    run: z.ZodOptional<z.ZodObject<{
        days: z.ZodNumber;
        best: z.ZodNumber;
        recentDates: z.ZodArray<z.ZodString, "many">;
        lastRecapDate: z.ZodOptional<z.ZodString>;
        updatedAt: z.ZodOptional<z.ZodType<import("../types").Timestamp, z.ZodTypeDef, import("../types").Timestamp>>;
    }, "strip", z.ZodTypeAny, {
        days: number;
        best: number;
        recentDates: string[];
        updatedAt?: import("../types").Timestamp | undefined;
        lastRecapDate?: string | undefined;
    }, {
        days: number;
        best: number;
        recentDates: string[];
        updatedAt?: import("../types").Timestamp | undefined;
        lastRecapDate?: string | undefined;
    }>>;
    lastMissNoticeDate: z.ZodOptional<z.ZodString>;
    supportMessages: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodDefault<z.ZodBoolean>;
        offSenderIds: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        enabled: boolean;
        offSenderIds: string[];
    }, {
        enabled?: boolean | undefined;
        offSenderIds?: string[] | undefined;
    }>>;
    isOpen: z.ZodOptional<z.ZodBoolean>;
    maxMembers: z.ZodOptional<z.ZodNumber>;
    availableSlots: z.ZodOptional<z.ZodArray<z.ZodObject<{
        dayOfWeek: z.ZodNumber;
        hour: z.ZodNumber;
        minute: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        dayOfWeek: number;
        hour: number;
        minute: number;
    }, {
        dayOfWeek: number;
        hour: number;
        minute: number;
    }>, "many">>;
    scheduledCallSlot: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        dayOfWeek: z.ZodNumber;
        startTime: z.ZodString;
        endTime: z.ZodString;
        timezone: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        dayOfWeek: number;
        startTime: string;
        endTime: string;
        timezone: string;
    }, {
        dayOfWeek: number;
        startTime: string;
        endTime: string;
        timezone: string;
    }>>>;
}, "strip", z.ZodTypeAny, {
    type: "system" | "onboarding" | "coach" | "alignment" | "social" | "supporters";
    name: string;
    membersById: Record<string, {
        userId: string;
        userProfile: {
            invitationCode: string;
            id?: string | undefined;
            emojiId?: {
                emoji: string;
            } | undefined;
        };
        currentStreak?: {
            color: string;
            streakStart?: import("../types").Timestamp | undefined;
        } | undefined;
        role?: "supported" | "supporter" | undefined;
        permissions?: {
            summary: boolean;
            dayOutcomes: boolean;
            impulseMoments: boolean;
            sessions: boolean;
        } | undefined;
        notificationPreferences?: {
            plan: boolean;
            messages: boolean;
        } | undefined;
        joinedAt?: import("../types").Timestamp | undefined;
        displayName?: string | undefined;
        messagePrompts?: {
            remindedAt?: import("../types").Timestamp | undefined;
            freshPromptAt?: import("../types").Timestamp | undefined;
        } | undefined;
    }>;
    isTemplate: boolean;
    ownerId: string;
    memberIds: string[];
    unreadMessageCountsById: Record<string, number>;
    tacticCount: number;
    id?: string | undefined;
    createdAt?: import("../types").Timestamp | undefined;
    updatedAt?: import("../types").Timestamp | undefined;
    image?: {
        uri: string;
        storagePath: string;
        contentType: string;
        createdAt?: import("../types").Timestamp | undefined;
        updatedAt?: import("../types").Timestamp | undefined;
        title?: string | undefined;
        sizeBytes?: number | undefined;
        metadata?: {
            width?: number | undefined;
            height?: number | undefined;
            durationMs?: number | undefined;
            transcript?: string | undefined;
            lyrics?: string | undefined;
            lyricsAlignment?: {
                words: {
                    text: string;
                    startS: number;
                    endS: number;
                }[];
                lines: {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }[];
            } | undefined;
            meterings?: {
                db: number;
                timestampMs?: number | undefined;
            }[] | undefined;
        } | undefined;
    } | undefined;
    description?: string | undefined;
    archivedAt?: import("../types").Timestamp | undefined;
    coverPhoto?: {
        uri: string;
        storagePath: string;
        contentType: string;
        createdAt?: import("../types").Timestamp | undefined;
        updatedAt?: import("../types").Timestamp | undefined;
        title?: string | undefined;
        sizeBytes?: number | undefined;
        metadata?: {
            width?: number | undefined;
            height?: number | undefined;
            durationMs?: number | undefined;
            transcript?: string | undefined;
            lyrics?: string | undefined;
            lyricsAlignment?: {
                words: {
                    text: string;
                    startS: number;
                    endS: number;
                }[];
                lines: {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }[];
            } | undefined;
            meterings?: {
                db: number;
                timestampMs?: number | undefined;
            }[] | undefined;
        } | undefined;
    } | undefined;
    isPublic?: boolean | undefined;
    inviteCode?: string | undefined;
    lastMessage?: {
        createdAt: import("../types").Timestamp;
        updatedAt: import("../types").Timestamp;
        type: "user_message";
        userId: string;
        sessionId: string;
        dateString: string;
        timestamp: import("../types").Timestamp;
        isDisplayable: true;
        data: {
            message?: any;
        };
        id?: string | undefined;
        behaviorIds?: string[] | undefined;
        tacticId?: string | undefined;
        impulseId?: string | undefined;
        respondingToLogId?: string | undefined;
        voice?: {
            callLogId: string;
            interrupted?: boolean | undefined;
            backfilled?: boolean | undefined;
        } | undefined;
        audioAttachment?: {
            uri: string;
            storagePath: string;
            contentType: string;
            createdAt?: import("../types").Timestamp | undefined;
            updatedAt?: import("../types").Timestamp | undefined;
            title?: string | undefined;
            sizeBytes?: number | undefined;
            metadata?: {
                width?: number | undefined;
                height?: number | undefined;
                durationMs?: number | undefined;
                transcript?: string | undefined;
                lyrics?: string | undefined;
                lyricsAlignment?: {
                    words: {
                        text: string;
                        startS: number;
                        endS: number;
                    }[];
                    lines: {
                        text: string;
                        startS: number;
                        endS: number;
                        wordStart: number;
                        wordEnd: number;
                    }[];
                } | undefined;
                meterings?: {
                    db: number;
                    timestampMs?: number | undefined;
                }[] | undefined;
            } | undefined;
        } | undefined;
        strategyFor?: {
            behaviorIds: string[];
            behaviorNames: string[];
        } | undefined;
    } | undefined;
    behaviorTopicIds?: string[] | undefined;
    timezoneOffsets?: number[] | undefined;
    share?: {
        dayOutcomes: boolean;
        recaps: boolean;
    } | undefined;
    run?: {
        days: number;
        best: number;
        recentDates: string[];
        updatedAt?: import("../types").Timestamp | undefined;
        lastRecapDate?: string | undefined;
    } | undefined;
    lastMissNoticeDate?: string | undefined;
    supportMessages?: {
        enabled: boolean;
        offSenderIds: string[];
    } | undefined;
    isOpen?: boolean | undefined;
    maxMembers?: number | undefined;
    availableSlots?: {
        dayOfWeek: number;
        hour: number;
        minute: number;
    }[] | undefined;
    scheduledCallSlot?: {
        dayOfWeek: number;
        startTime: string;
        endTime: string;
        timezone: string;
    } | null | undefined;
}, {
    name: string;
    membersById: Record<string, {
        userId: string;
        userProfile: {
            invitationCode: string;
            id?: string | undefined;
            emojiId?: {
                emoji: string;
            } | undefined;
        };
        currentStreak?: {
            color: string;
            streakStart?: import("../types").Timestamp | undefined;
        } | undefined;
        role?: "supported" | "supporter" | undefined;
        permissions?: {
            summary?: boolean | undefined;
            dayOutcomes?: boolean | undefined;
            impulseMoments?: boolean | undefined;
            sessions?: boolean | undefined;
        } | undefined;
        notificationPreferences?: {
            plan?: boolean | undefined;
            messages?: boolean | undefined;
        } | undefined;
        joinedAt?: import("../types").Timestamp | undefined;
        displayName?: string | undefined;
        messagePrompts?: {
            remindedAt?: import("../types").Timestamp | undefined;
            freshPromptAt?: import("../types").Timestamp | undefined;
        } | undefined;
    }>;
    ownerId: string;
    unreadMessageCountsById: Record<string, number>;
    id?: string | undefined;
    createdAt?: import("../types").Timestamp | undefined;
    updatedAt?: import("../types").Timestamp | undefined;
    type?: "system" | "onboarding" | "coach" | "alignment" | "social" | "supporters" | undefined;
    image?: {
        uri: string;
        storagePath: string;
        contentType: string;
        createdAt?: import("../types").Timestamp | undefined;
        updatedAt?: import("../types").Timestamp | undefined;
        title?: string | undefined;
        sizeBytes?: number | undefined;
        metadata?: {
            width?: number | undefined;
            height?: number | undefined;
            durationMs?: number | undefined;
            transcript?: string | undefined;
            lyrics?: string | undefined;
            lyricsAlignment?: {
                words: {
                    text: string;
                    startS: number;
                    endS: number;
                }[];
                lines: {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }[];
            } | undefined;
            meterings?: {
                db: number;
                timestampMs?: number | undefined;
            }[] | undefined;
        } | undefined;
    } | undefined;
    description?: string | undefined;
    archivedAt?: import("../types").Timestamp | undefined;
    isTemplate?: boolean | undefined;
    coverPhoto?: {
        uri: string;
        storagePath: string;
        contentType: string;
        createdAt?: import("../types").Timestamp | undefined;
        updatedAt?: import("../types").Timestamp | undefined;
        title?: string | undefined;
        sizeBytes?: number | undefined;
        metadata?: {
            width?: number | undefined;
            height?: number | undefined;
            durationMs?: number | undefined;
            transcript?: string | undefined;
            lyrics?: string | undefined;
            lyricsAlignment?: {
                words: {
                    text: string;
                    startS: number;
                    endS: number;
                }[];
                lines: {
                    text: string;
                    startS: number;
                    endS: number;
                    wordStart: number;
                    wordEnd: number;
                }[];
            } | undefined;
            meterings?: {
                db: number;
                timestampMs?: number | undefined;
            }[] | undefined;
        } | undefined;
    } | undefined;
    memberIds?: string[] | undefined;
    isPublic?: boolean | undefined;
    inviteCode?: string | undefined;
    lastMessage?: {
        createdAt: import("../types").Timestamp;
        updatedAt: import("../types").Timestamp;
        type: "user_message";
        userId: string;
        sessionId: string;
        dateString: string;
        timestamp: import("../types").Timestamp;
        isDisplayable: true;
        data: {
            message?: any;
        };
        id?: string | undefined;
        behaviorIds?: string[] | undefined;
        tacticId?: string | undefined;
        impulseId?: string | undefined;
        respondingToLogId?: string | undefined;
        voice?: {
            callLogId: string;
            interrupted?: boolean | undefined;
            backfilled?: boolean | undefined;
        } | undefined;
        audioAttachment?: {
            uri: string;
            storagePath: string;
            contentType: string;
            createdAt?: import("../types").Timestamp | undefined;
            updatedAt?: import("../types").Timestamp | undefined;
            title?: string | undefined;
            sizeBytes?: number | undefined;
            metadata?: {
                width?: number | undefined;
                height?: number | undefined;
                durationMs?: number | undefined;
                transcript?: string | undefined;
                lyrics?: string | undefined;
                lyricsAlignment?: {
                    words: {
                        text: string;
                        startS: number;
                        endS: number;
                    }[];
                    lines: {
                        text: string;
                        startS: number;
                        endS: number;
                        wordStart: number;
                        wordEnd: number;
                    }[];
                } | undefined;
                meterings?: {
                    db: number;
                    timestampMs?: number | undefined;
                }[] | undefined;
            } | undefined;
        } | undefined;
        strategyFor?: {
            behaviorIds: string[];
            behaviorNames: string[];
        } | undefined;
    } | undefined;
    tacticCount?: number | undefined;
    behaviorTopicIds?: string[] | undefined;
    timezoneOffsets?: number[] | undefined;
    share?: {
        dayOutcomes?: boolean | undefined;
        recaps?: boolean | undefined;
    } | undefined;
    run?: {
        days: number;
        best: number;
        recentDates: string[];
        updatedAt?: import("../types").Timestamp | undefined;
        lastRecapDate?: string | undefined;
    } | undefined;
    lastMissNoticeDate?: string | undefined;
    supportMessages?: {
        enabled?: boolean | undefined;
        offSenderIds?: string[] | undefined;
    } | undefined;
    isOpen?: boolean | undefined;
    maxMembers?: number | undefined;
    availableSlots?: {
        dayOfWeek: number;
        hour: number;
        minute: number;
    }[] | undefined;
    scheduledCallSlot?: {
        dayOfWeek: number;
        startTime: string;
        endTime: string;
        timezone: string;
    } | null | undefined;
}>;
export type SupportGroupMember = z.infer<typeof supportGroupMemberSchema>;
export type SupportGroup = z.infer<typeof supportGroupSchema>;
export declare const isValidSupportGroupMember: (value: unknown) => value is SupportGroupMember;
export declare const isValidSupportGroup: (value: unknown) => value is SupportGroup;
