export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      backpack_items: {
        Row: {
          amount: number
          created_at: string
          id: string
          item_type: string
          label: string
          lottery_pool_id: string | null
          profile_id: string
          ref_id: string | null
          source: string
          status: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          id?: string
          item_type: string
          label: string
          lottery_pool_id?: string | null
          profile_id: string
          ref_id?: string | null
          source?: string
          status?: string
          used_at?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          item_type?: string
          label?: string
          lottery_pool_id?: string | null
          profile_id?: string
          ref_id?: string | null
          source?: string
          status?: string
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "backpack_items_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "backpack_items_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      badges: {
        Row: {
          category: string
          created_at: string
          description: string | null
          icon: string
          id: string
          name: string
          rarity: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          name: string
          rarity?: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          name?: string
          rarity?: string
        }
        Relationships: []
      }
      blocked_users: {
        Row: {
          blocked_id: string
          blocker_id: string
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          blocked_id: string
          blocker_id: string
          created_at?: string
          id?: string
        }
        Update: {
          blocked_id?: string
          blocker_id?: string
          created_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "blocked_users_blocked_id_fkey"
            columns: ["blocked_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blocked_users_blocked_id_fkey"
            columns: ["blocked_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blocked_users_blocker_id_fkey"
            columns: ["blocker_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blocked_users_blocker_id_fkey"
            columns: ["blocker_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      bot_battle_sessions: {
        Row: {
          answers: NonNullable<Json>
          bot_score: number
          created_at: string
          difficulty: string
          id: string
          issues: NonNullable<Json>
          player_score: number
          profile_id: string
          result: Json | null
          started_at: string
          status: string
          updated_at: string
          words: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          bot_score?: number
          created_at?: string
          difficulty: string
          id: string
          issues?: NonNullable<Json>
          player_score?: number
          profile_id: string
          result?: Json | null
          started_at?: string
          status?: string
          updated_at?: string
          words: NonNullable<Json>
        }
        Update: {
          answers?: NonNullable<Json>
          bot_score?: number
          created_at?: string
          difficulty?: string
          id?: string
          issues?: NonNullable<Json>
          player_score?: number
          profile_id?: string
          result?: Json | null
          started_at?: string
          status?: string
          updated_at?: string
          words?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "bot_battle_sessions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bot_battle_sessions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      challenge_rewards: {
        Row: {
          challenge_type: string
          claimed: boolean
          created_at: string
          id: string
          profile_id: string
          rank_achieved: number | null
          reward_type: string
          reward_value: number
          season_id: string
        }
        ComputedFields: never
        Insert: {
          challenge_type?: string
          claimed?: boolean
          created_at?: string
          id?: string
          profile_id: string
          rank_achieved?: number | null
          reward_type?: string
          reward_value?: number
          season_id: string
        }
        Update: {
          challenge_type?: string
          claimed?: boolean
          created_at?: string
          id?: string
          profile_id?: string
          rank_achieved?: number | null
          reward_type?: string
          reward_value?: number
          season_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "challenge_rewards_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenge_rewards_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenge_rewards_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      class_assignments: {
        Row: {
          assignment_type: string | null
          class_id: string | null
          class_name: string | null
          created_at: string
          description: string | null
          due_date: string | null
          grade: number | null
          id: string
          is_active: boolean
          profile_id: string | null
          target_data: Json | null
          teacher_id: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          assignment_type?: string | null
          class_id?: string | null
          class_name?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          grade?: number | null
          id?: string
          is_active?: boolean
          profile_id?: string | null
          target_data?: Json | null
          teacher_id?: string | null
          title?: string | null
        }
        Update: {
          assignment_type?: string | null
          class_id?: string | null
          class_name?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          grade?: number | null
          id?: string
          is_active?: boolean
          profile_id?: string | null
          target_data?: Json | null
          teacher_id?: string | null
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "class_assignments_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "teacher_classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_assignments_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_assignments_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_assignments_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_assignments_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      class_challenges: {
        Row: {
          class_name: string
          composite_score: number
          created_at: string
          grade: number
          id: string
          member_count: number
          rank_position: number | null
          season_id: string
          total_answered: number
          total_correct: number
          total_levels_completed: number
          total_words: number
          total_xp: number
        }
        ComputedFields: never
        Insert: {
          class_name: string
          composite_score?: number
          created_at?: string
          grade?: number
          id?: string
          member_count?: number
          rank_position?: number | null
          season_id: string
          total_answered?: number
          total_correct?: number
          total_levels_completed?: number
          total_words?: number
          total_xp?: number
        }
        Update: {
          class_name?: string
          composite_score?: number
          created_at?: string
          grade?: number
          id?: string
          member_count?: number
          rank_position?: number | null
          season_id?: string
          total_answered?: number
          total_correct?: number
          total_levels_completed?: number
          total_words?: number
          total_xp?: number
        }
        Relationships: [
          {
            foreignKeyName: "class_challenges_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      class_competitions: {
        Row: {
          class_id: string | null
          class_name: string | null
          competition_type: string | null
          created_at: string
          description: string | null
          end_date: string | null
          end_time: string | null
          grade: number | null
          id: string
          is_active: boolean
          name: string | null
          reward_coins: number
          reward_data: Json | null
          start_date: string | null
          start_time: string | null
          status: string | null
          target_data: Json | null
          teacher_id: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          class_id?: string | null
          class_name?: string | null
          competition_type?: string | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          end_time?: string | null
          grade?: number | null
          id?: string
          is_active?: boolean
          name?: string | null
          reward_coins?: number
          reward_data?: Json | null
          start_date?: string | null
          start_time?: string | null
          status?: string | null
          target_data?: Json | null
          teacher_id?: string | null
          title?: string | null
        }
        Update: {
          class_id?: string | null
          class_name?: string | null
          competition_type?: string | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          end_time?: string | null
          grade?: number | null
          id?: string
          is_active?: boolean
          name?: string | null
          reward_coins?: number
          reward_data?: Json | null
          start_date?: string | null
          start_time?: string | null
          status?: string | null
          target_data?: Json | null
          teacher_id?: string | null
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "class_competitions_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "teacher_classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_competitions_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_competitions_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      code_redemptions: {
        Row: {
          code_id: string
          id: string
          profile_id: string
          redeemed_at: string
        }
        ComputedFields: never
        Insert: {
          code_id: string
          id?: string
          profile_id: string
          redeemed_at?: string
        }
        Update: {
          code_id?: string
          id?: string
          profile_id?: string
          redeemed_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "code_redemptions_code_id_fkey"
            columns: ["code_id"]
            isOneToOne: false
            referencedRelation: "redemption_codes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "code_redemptions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "code_redemptions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      combo_records: {
        Row: {
          combo_count: number
          created_at: string
          id: string
          level_name: string | null
          mode: string
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          combo_count?: number
          created_at?: string
          id?: string
          level_name?: string | null
          mode?: string
          profile_id: string
        }
        Update: {
          combo_count?: number
          created_at?: string
          id?: string
          level_name?: string | null
          mode?: string
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "combo_records_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "combo_records_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      dac_flags: {
        Row: {
          created_at: string
          id: string
          meta: NonNullable<Json>
          profile_id: string
          reason: string
          severity: string
          source: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          meta?: NonNullable<Json>
          profile_id: string
          reason: string
          severity?: string
          source: string
        }
        Update: {
          created_at?: string
          id?: string
          meta?: NonNullable<Json>
          profile_id?: string
          reason?: string
          severity?: string
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "dac_flags_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dac_flags_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      dac_review_cases: {
        Row: {
          created_at: string
          id: string
          match_id: string
          profile_id: string
          reason: string
          review_note: string | null
          reviewed_at: string | null
          reviewer_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          match_id: string
          profile_id: string
          reason: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewer_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          match_id?: string
          profile_id?: string
          reason?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewer_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dac_review_cases_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "ranked_matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dac_review_cases_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dac_review_cases_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      dac_review_decisions: {
        Row: {
          case_id: string
          created_at: string
          decision: string
          id: string
          note: string
          reviewer_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          case_id: string
          created_at?: string
          decision: string
          id?: string
          note: string
          reviewer_id: string
          updated_at?: string
        }
        Update: {
          case_id?: string
          created_at?: string
          decision?: string
          id?: string
          note?: string
          reviewer_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dac_review_decisions_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "dac_review_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_quests: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          quest_type: string
          reward_amount: number
          reward_type: string
          target: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          quest_type: string
          reward_amount?: number
          reward_type?: string
          target?: number
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          quest_type?: string
          reward_amount?: number
          reward_type?: string
          target?: number
          title?: string
        }
        Relationships: []
      }
      event_claims: {
        Row: {
          claimed_at: string
          event_code: string
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string
          event_code: string
          profile_id: string
        }
        Update: {
          claimed_at?: string
          event_code?: string
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_claims_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_claims_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      friend_battle_invites: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          match_id: string | null
          receiver_id: string
          sender_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id?: string
          match_id?: string | null
          receiver_id: string
          sender_id: string
          status?: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          match_id?: string | null
          receiver_id?: string
          sender_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "friend_battle_invites_receiver_id_fkey"
            columns: ["receiver_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "friend_battle_invites_receiver_id_fkey"
            columns: ["receiver_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "friend_battle_invites_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "friend_battle_invites_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      friend_requests: {
        Row: {
          created_at: string
          id: string
          receiver_id: string
          sender_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          receiver_id: string
          sender_id: string
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          receiver_id?: string
          sender_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "friend_requests_receiver_id_fkey"
            columns: ["receiver_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "friend_requests_receiver_id_fkey"
            columns: ["receiver_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "friend_requests_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "friend_requests_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      friendships: {
        Row: {
          created_at: string
          id: string
          user1_id: string
          user2_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          user1_id: string
          user2_id: string
        }
        Update: {
          created_at?: string
          id?: string
          user1_id?: string
          user2_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "friendships_user1_id_fkey"
            columns: ["user1_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "friendships_user1_id_fkey"
            columns: ["user1_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "friendships_user2_id_fkey"
            columns: ["user2_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "friendships_user2_id_fkey"
            columns: ["user2_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      grade_challenges: {
        Row: {
          challenge_name: string
          completed: boolean
          composite_score: number
          created_at: string
          current_value: number
          grade: number
          id: string
          member_count: number
          rank_position: number | null
          reward_type: string
          reward_value: number
          season_id: string
          target_value: number
          total_answered: number
          total_correct: number
          total_levels_completed: number
          total_xp: number
        }
        ComputedFields: never
        Insert: {
          challenge_name: string
          completed?: boolean
          composite_score?: number
          created_at?: string
          current_value?: number
          grade?: number
          id?: string
          member_count?: number
          rank_position?: number | null
          reward_type?: string
          reward_value?: number
          season_id: string
          target_value?: number
          total_answered?: number
          total_correct?: number
          total_levels_completed?: number
          total_xp?: number
        }
        Update: {
          challenge_name?: string
          completed?: boolean
          composite_score?: number
          created_at?: string
          current_value?: number
          grade?: number
          id?: string
          member_count?: number
          rank_position?: number | null
          reward_type?: string
          reward_value?: number
          season_id?: string
          target_value?: number
          total_answered?: number
          total_correct?: number
          total_levels_completed?: number
          total_xp?: number
        }
        Relationships: [
          {
            foreignKeyName: "grade_challenges_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      halloween_matches: {
        Row: {
          created_at: string
          ends_at: string
          grade_key: number
          id: string
          mode: string
          started_at: string
          status: string
          winner_team: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ends_at?: string
          grade_key: number
          id?: string
          mode: string
          started_at?: string
          status?: string
          winner_team?: number | null
        }
        Update: {
          created_at?: string
          ends_at?: string
          grade_key?: number
          id?: string
          mode?: string
          started_at?: string
          status?: string
          winner_team?: number | null
        }
        Relationships: []
      }
      halloween_players: {
        Row: {
          answered: number
          avatar_url: string | null
          boosts: string[]
          correct: number
          display_name: string
          effects: string[]
          is_bot: boolean
          items: string[]
          match_id: string
          profile_id: string | null
          reward: number | null
          score: number
          shield: boolean
          slot: number
          streak: number
          team: number
        }
        ComputedFields: never
        Insert: {
          answered?: number
          avatar_url?: string | null
          boosts?: string[]
          correct?: number
          display_name: string
          effects?: string[]
          is_bot?: boolean
          items?: string[]
          match_id: string
          profile_id?: string | null
          reward?: number | null
          score?: number
          shield?: boolean
          slot: number
          streak?: number
          team: number
        }
        Update: {
          answered?: number
          avatar_url?: string | null
          boosts?: string[]
          correct?: number
          display_name?: string
          effects?: string[]
          is_bot?: boolean
          items?: string[]
          match_id?: string
          profile_id?: string | null
          reward?: number | null
          score?: number
          shield?: boolean
          slot?: number
          streak?: number
          team?: number
        }
        Relationships: [
          {
            foreignKeyName: "halloween_players_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "halloween_matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "halloween_players_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "halloween_players_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      halloween_questions: {
        Row: {
          answer: string
          flags: string[]
          idx: number
          match_id: string
          options: NonNullable<Json>
          prompt: string
          removed: NonNullable<Json>
          slot: number
        }
        ComputedFields: never
        Insert: {
          answer: string
          flags?: string[]
          idx: number
          match_id: string
          options: NonNullable<Json>
          prompt: string
          removed?: NonNullable<Json>
          slot: number
        }
        Update: {
          answer?: string
          flags?: string[]
          idx?: number
          match_id?: string
          options?: NonNullable<Json>
          prompt?: string
          removed?: NonNullable<Json>
          slot?: number
        }
        Relationships: [
          {
            foreignKeyName: "halloween_questions_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "halloween_matches"
            referencedColumns: ["id"]
          },
        ]
      }
      halloween_queue: {
        Row: {
          created_at: string
          grade_key: number
          mode: string
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          grade_key: number
          mode: string
          profile_id: string
        }
        Update: {
          created_at?: string
          grade_key?: number
          mode?: string
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "halloween_queue_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "halloween_queue_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      halloween_rewards: {
        Row: {
          coins: number
          created_at: string
          day: string
          match_id: string
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          coins: number
          created_at?: string
          day: string
          match_id: string
          profile_id: string
        }
        Update: {
          coins?: number
          created_at?: string
          day?: string
          match_id?: string
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "halloween_rewards_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "halloween_matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "halloween_rewards_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "halloween_rewards_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      hs_learning_progress: {
        Row: {
          correct_count: number
          created_at: string
          id: string
          incorrect_count: number
          last_reviewed_at: string | null
          mastery_level: number
          profile_id: string
          updated_at: string
          word_id: string
        }
        ComputedFields: never
        Insert: {
          correct_count?: number
          created_at?: string
          id?: string
          incorrect_count?: number
          last_reviewed_at?: string | null
          mastery_level?: number
          profile_id: string
          updated_at?: string
          word_id: string
        }
        Update: {
          correct_count?: number
          created_at?: string
          id?: string
          incorrect_count?: number
          last_reviewed_at?: string | null
          mastery_level?: number
          profile_id?: string
          updated_at?: string
          word_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hs_learning_progress_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hs_learning_progress_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hs_learning_progress_word_id_fkey"
            columns: ["word_id"]
            isOneToOne: false
            referencedRelation: "hs_words"
            referencedColumns: ["id"]
          },
        ]
      }
      hs_words: {
        Row: {
          created_at: string
          definition: string | null
          example: string | null
          grade: number
          id: string
          meaning: string
          order_index: number
          phonetic: string | null
          subject: string
          unit: number
          unit_name: string | null
          word: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          definition?: string | null
          example?: string | null
          grade?: number
          id?: string
          meaning: string
          order_index?: number
          phonetic?: string | null
          subject: string
          unit?: number
          unit_name?: string | null
          word: string
        }
        Update: {
          created_at?: string
          definition?: string | null
          example?: string | null
          grade?: number
          id?: string
          meaning?: string
          order_index?: number
          phonetic?: string | null
          subject?: string
          unit?: number
          unit_name?: string | null
          word?: string
        }
        Relationships: []
      }
      kill_sound_packs: {
        Row: {
          code: string
          created_at: string
          description: string | null
          icon_url: string | null
          icon_urls: Json | null
          id: string
          is_default: boolean
          name: string
          preview_icon: string | null
          price: number
          rarity: string
          sound_urls: NonNullable<Json>
          variant_icon_urls: Json | null
          variant_urls: Json | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          description?: string | null
          icon_url?: string | null
          icon_urls?: Json | null
          id?: string
          is_default?: boolean
          name: string
          preview_icon?: string | null
          price?: number
          rarity?: string
          sound_urls: NonNullable<Json>
          variant_icon_urls?: Json | null
          variant_urls?: Json | null
        }
        Update: {
          code?: string
          created_at?: string
          description?: string | null
          icon_url?: string | null
          icon_urls?: Json | null
          id?: string
          is_default?: boolean
          name?: string
          preview_icon?: string | null
          price?: number
          rarity?: string
          sound_urls?: NonNullable<Json>
          variant_icon_urls?: Json | null
          variant_urls?: Json | null
        }
        Relationships: []
      }
      leaderboard_reward_reversal_audit: {
        Row: {
          batch: string
          created_at: string
          id: string
          result: NonNullable<Json>
          snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          batch: string
          created_at?: string
          id?: string
          result?: NonNullable<Json>
          snapshot: NonNullable<Json>
        }
        Update: {
          batch?: string
          created_at?: string
          id?: string
          result?: NonNullable<Json>
          snapshot?: NonNullable<Json>
        }
        Relationships: []
      }
      learning_progress: {
        Row: {
          correct_count: number
          created_at: string
          id: string
          incorrect_count: number
          last_reviewed_at: string | null
          mastery_level: number
          profile_id: string
          updated_at: string
          word_id: string
        }
        ComputedFields: never
        Insert: {
          correct_count?: number
          created_at?: string
          id?: string
          incorrect_count?: number
          last_reviewed_at?: string | null
          mastery_level?: number
          profile_id: string
          updated_at?: string
          word_id: string
        }
        Update: {
          correct_count?: number
          created_at?: string
          id?: string
          incorrect_count?: number
          last_reviewed_at?: string | null
          mastery_level?: number
          profile_id?: string
          updated_at?: string
          word_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "learning_progress_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "learning_progress_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "learning_progress_word_id_fkey"
            columns: ["word_id"]
            isOneToOne: false
            referencedRelation: "words"
            referencedColumns: ["id"]
          },
        ]
      }
      level_progress: {
        Row: {
          attempts: number
          best_score: number
          completed_at: string | null
          created_at: string
          id: string
          level_id: string
          profile_id: string
          stars: number
          status: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          best_score?: number
          completed_at?: string | null
          created_at?: string
          id?: string
          level_id: string
          profile_id: string
          stars?: number
          status?: string
        }
        Update: {
          attempts?: number
          best_score?: number
          completed_at?: string | null
          created_at?: string
          id?: string
          level_id?: string
          profile_id?: string
          stars?: number
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "level_progress_level_id_fkey"
            columns: ["level_id"]
            isOneToOne: false
            referencedRelation: "levels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "level_progress_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "level_progress_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      level_sessions: {
        Row: {
          completed_at: string | null
          id: string
          level_id: string
          profile_id: string
          started_at: string
          total_words: number
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          id?: string
          level_id: string
          profile_id: string
          started_at?: string
          total_words: number
        }
        Update: {
          completed_at?: string | null
          id?: string
          level_id?: string
          profile_id?: string
          started_at?: string
          total_words?: number
        }
        Relationships: [
          {
            foreignKeyName: "level_sessions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "level_sessions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      levels: {
        Row: {
          created_at: string
          grade: number
          id: string
          name: string
          order_index: number
          unit: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          grade: number
          id?: string
          name: string
          order_index?: number
          unit: number
        }
        Update: {
          created_at?: string
          grade?: number
          id?: string
          name?: string
          order_index?: number
          unit?: number
        }
        Relationships: []
      }
      lottery_progress: {
        Row: {
          created_at: string
          discounted_purchases: number
          pity_legendary: number
          pity_main: number
          pity_mythology: number
          pity_sub: number
          pool_id: string
          profile_id: string
          promotion_draws: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          discounted_purchases?: number
          pity_legendary?: number
          pity_main?: number
          pity_mythology?: number
          pity_sub?: number
          pool_id: string
          profile_id: string
          promotion_draws?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          discounted_purchases?: number
          pity_legendary?: number
          pity_main?: number
          pity_mythology?: number
          pity_sub?: number
          pool_id?: string
          profile_id?: string
          promotion_draws?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lottery_progress_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lottery_progress_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      match_answers: {
        Row: {
          answer: string | null
          answered_at: string
          id: string
          is_correct: boolean
          match_id: string
          player_id: string
          question_index: number
        }
        ComputedFields: never
        Insert: {
          answer?: string | null
          answered_at?: string
          id?: string
          is_correct?: boolean
          match_id: string
          player_id: string
          question_index: number
        }
        Update: {
          answer?: string | null
          answered_at?: string
          id?: string
          is_correct?: boolean
          match_id?: string
          player_id?: string
          question_index?: number
        }
        Relationships: []
      }
      match_bot_state: {
        Row: {
          bot_slots: number[]
          cosmetics: NonNullable<Json>
          created_at: string
          identities: NonNullable<Json>
          match_id: string
          rank_results: NonNullable<Json>
          schedule: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bot_slots: number[]
          cosmetics?: NonNullable<Json>
          created_at?: string
          identities?: NonNullable<Json>
          match_id: string
          rank_results?: NonNullable<Json>
          schedule: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          bot_slots?: number[]
          cosmetics?: NonNullable<Json>
          created_at?: string
          identities?: NonNullable<Json>
          match_id?: string
          rank_results?: NonNullable<Json>
          schedule?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "match_bot_state_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: true
            referencedRelation: "ranked_matches"
            referencedColumns: ["id"]
          },
        ]
      }
      match_parties: {
        Row: {
          created_at: string
          expires_at: string
          grade: number
          id: string
          invited_id: string | null
          leader_id: string
          match_id: string | null
          member_id: string | null
          status: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          grade: number
          id?: string
          invited_id?: string | null
          leader_id: string
          match_id?: string | null
          member_id?: string | null
          status?: string
          subject?: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          grade?: number
          id?: string
          invited_id?: string | null
          leader_id?: string
          match_id?: string | null
          member_id?: string | null
          status?: string
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "match_parties_invited_id_fkey"
            columns: ["invited_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_parties_invited_id_fkey"
            columns: ["invited_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_parties_leader_id_fkey"
            columns: ["leader_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_parties_leader_id_fkey"
            columns: ["leader_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_parties_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "ranked_matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_parties_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_parties_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      match_question_issues: {
        Row: {
          issued_at: string
          match_id: string
          options: NonNullable<Json>
          profile_id: string
          question_index: number
          question_type: string
        }
        ComputedFields: never
        Insert: {
          issued_at?: string
          match_id: string
          options: NonNullable<Json>
          profile_id: string
          question_index: number
          question_type?: string
        }
        Update: {
          issued_at?: string
          match_id?: string
          options?: NonNullable<Json>
          profile_id?: string
          question_index?: number
          question_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "match_question_issues_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: false
            referencedRelation: "ranked_matches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_question_issues_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_question_issues_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      match_question_secrets: {
        Row: {
          created_at: string
          match_id: string
          words: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          match_id: string
          words: NonNullable<Json>
        }
        Update: {
          created_at?: string
          match_id?: string
          words?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "match_question_secrets_match_id_fkey"
            columns: ["match_id"]
            isOneToOne: true
            referencedRelation: "ranked_matches"
            referencedColumns: ["id"]
          },
        ]
      }
      match_queue: {
        Row: {
          created_at: string
          elo_rating: number
          grade: number
          id: string
          match_id: string | null
          match_type: string
          mode: string
          party_id: string | null
          party_size: number
          profile_id: string
          search_request_id: string | null
          status: string
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          elo_rating?: number
          grade?: number
          id?: string
          match_id?: string | null
          match_type?: string
          mode?: string
          party_id?: string | null
          party_size?: number
          profile_id: string
          search_request_id?: string | null
          status?: string
          subject?: string | null
        }
        Update: {
          created_at?: string
          elo_rating?: number
          grade?: number
          id?: string
          match_id?: string | null
          match_type?: string
          mode?: string
          party_id?: string | null
          party_size?: number
          profile_id?: string
          search_request_id?: string | null
          status?: string
          subject?: string | null
        }
        Relationships: []
      }
      match_search_requests: {
        Row: {
          cancelled: boolean
          created_at: string
          match_type: string | null
          mode: string
          party_id: string | null
          profile_id: string
          request_id: string
          subject: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cancelled?: boolean
          created_at?: string
          match_type?: string | null
          mode: string
          party_id?: string | null
          profile_id: string
          request_id: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          cancelled?: boolean
          created_at?: string
          match_type?: string | null
          mode?: string
          party_id?: string | null
          profile_id?: string
          request_id?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      math_learning_progress: {
        Row: {
          correct_count: number
          created_at: string
          id: string
          incorrect_count: number
          last_reviewed_at: string | null
          mastery_level: number
          profile_id: string
          updated_at: string
          word_id: string
        }
        ComputedFields: never
        Insert: {
          correct_count?: number
          created_at?: string
          id?: string
          incorrect_count?: number
          last_reviewed_at?: string | null
          mastery_level?: number
          profile_id: string
          updated_at?: string
          word_id: string
        }
        Update: {
          correct_count?: number
          created_at?: string
          id?: string
          incorrect_count?: number
          last_reviewed_at?: string | null
          mastery_level?: number
          profile_id?: string
          updated_at?: string
          word_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "math_learning_progress_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "math_learning_progress_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "math_learning_progress_word_id_fkey"
            columns: ["word_id"]
            isOneToOne: false
            referencedRelation: "math_words"
            referencedColumns: ["id"]
          },
        ]
      }
      math_words: {
        Row: {
          created_at: string
          example: string | null
          id: string
          meaning: string
          phonetic: string | null
          topic: number
          topic_name: string
          word: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          example?: string | null
          id?: string
          meaning: string
          phonetic?: string | null
          topic?: number
          topic_name?: string
          word: string
        }
        Update: {
          created_at?: string
          example?: string | null
          id?: string
          meaning?: string
          phonetic?: string | null
          topic?: number
          topic_name?: string
          word?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          created_at: string
          id: string
          read_at: string | null
          receiver_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          read_at?: string | null
          receiver_id: string
          sender_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          read_at?: string | null
          receiver_id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_receiver_id_fkey"
            columns: ["receiver_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_receiver_id_fkey"
            columns: ["receiver_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      name_cards: {
        Row: {
          background_gradient: string
          category: string
          created_at: string
          description: string | null
          icon: string
          id: string
          in_gacha_pool: boolean
          name: string
          rarity: string
        }
        ComputedFields: never
        Insert: {
          background_gradient: string
          category?: string
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          in_gacha_pool?: boolean
          name: string
          rarity?: string
        }
        Update: {
          background_gradient?: string
          category?: string
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          in_gacha_pool?: boolean
          name?: string
          rarity?: string
        }
        Relationships: []
      }
      profile_boosts: {
        Row: {
          boost_type: string
          created_at: string
          expires_at: string | null
          id: string
          profile_id: string
          uses_remaining: number | null
        }
        ComputedFields: never
        Insert: {
          boost_type: string
          created_at?: string
          expires_at?: string | null
          id?: string
          profile_id: string
          uses_remaining?: number | null
        }
        Update: {
          boost_type?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          profile_id?: string
          uses_remaining?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "profile_boosts_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profile_boosts_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          ace_reach_count: number
          active_kill_sound_pack_id: string | null
          avatar_url: string | null
          background_type: string | null
          background_value: string | null
          ban_reason: string | null
          banned_until: string | null
          bot_wins: number
          class: string | null
          coins: number
          created_at: string
          elo_free: number
          elo_rating: number
          energy: number
          free_match_losses: number
          free_match_wins: number
          grade: number
          grade_selected_at: string | null
          id: string
          is_priority: boolean
          last_energy_restore: string | null
          last_login_date: string | null
          leaderboard_appearances: number
          level: number
          lifetime_coins_earned: number
          lobby_card_image: string | null
          losses: number
          max_combo: number
          max_energy: number
          perfect_clears: number
          priority_last_claim: string | null
          priority_since: string | null
          rank_points: number
          rank_stars: number
          rank_tier: string
          ranked_wins: number
          streak: number
          total_login_days: number
          total_xp: number
          updated_at: string
          user_id: string
          username: string
          wins: number
          xp: number
          xp_to_next_level: number
        }
        ComputedFields: never
        Insert: {
          ace_reach_count?: number
          active_kill_sound_pack_id?: string | null
          avatar_url?: string | null
          background_type?: string | null
          background_value?: string | null
          ban_reason?: string | null
          banned_until?: string | null
          bot_wins?: number
          class?: string | null
          coins?: number
          created_at?: string
          elo_free?: number
          elo_rating?: number
          energy?: number
          free_match_losses?: number
          free_match_wins?: number
          grade?: number
          grade_selected_at?: string | null
          id?: string
          is_priority?: boolean
          last_energy_restore?: string | null
          last_login_date?: string | null
          leaderboard_appearances?: number
          level?: number
          lifetime_coins_earned?: number
          lobby_card_image?: string | null
          losses?: number
          max_combo?: number
          max_energy?: number
          perfect_clears?: number
          priority_last_claim?: string | null
          priority_since?: string | null
          rank_points?: number
          rank_stars?: number
          rank_tier?: string
          ranked_wins?: number
          streak?: number
          total_login_days?: number
          total_xp?: number
          updated_at?: string
          user_id: string
          username: string
          wins?: number
          xp?: number
          xp_to_next_level?: number
        }
        Update: {
          ace_reach_count?: number
          active_kill_sound_pack_id?: string | null
          avatar_url?: string | null
          background_type?: string | null
          background_value?: string | null
          ban_reason?: string | null
          banned_until?: string | null
          bot_wins?: number
          class?: string | null
          coins?: number
          created_at?: string
          elo_free?: number
          elo_rating?: number
          energy?: number
          free_match_losses?: number
          free_match_wins?: number
          grade?: number
          grade_selected_at?: string | null
          id?: string
          is_priority?: boolean
          last_energy_restore?: string | null
          last_login_date?: string | null
          leaderboard_appearances?: number
          level?: number
          lifetime_coins_earned?: number
          lobby_card_image?: string | null
          losses?: number
          max_combo?: number
          max_energy?: number
          perfect_clears?: number
          priority_last_claim?: string | null
          priority_since?: string | null
          rank_points?: number
          rank_stars?: number
          rank_tier?: string
          ranked_wins?: number
          streak?: number
          total_login_days?: number
          total_xp?: number
          updated_at?: string
          user_id?: string
          username?: string
          wins?: number
          xp?: number
          xp_to_next_level?: number
        }
        Relationships: [
          {
            foreignKeyName: "profiles_active_kill_sound_pack_id_fkey"
            columns: ["active_kill_sound_pack_id"]
            isOneToOne: false
            referencedRelation: "kill_sound_packs"
            referencedColumns: ["id"]
          },
        ]
      }
      ranked_matches: {
        Row: {
          created_at: string
          ended_at: string | null
          grade: number
          id: string
          match_type: string
          mode: string
          player1_id: string | null
          player1_score: number
          player2_id: string | null
          player2_score: number
          player3_id: string | null
          player4_id: string | null
          question_count: number
          rank_voided: boolean
          started_at: string | null
          status: string
          subject: string | null
          team1_score: number
          team2_score: number
          winner_id: string | null
          winner_team: number | null
          words: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ended_at?: string | null
          grade?: number
          id?: string
          match_type?: string
          mode?: string
          player1_id?: string | null
          player1_score?: number
          player2_id?: string | null
          player2_score?: number
          player3_id?: string | null
          player4_id?: string | null
          question_count?: number
          rank_voided?: boolean
          started_at?: string | null
          status?: string
          subject?: string | null
          team1_score?: number
          team2_score?: number
          winner_id?: string | null
          winner_team?: number | null
          words?: Json | null
        }
        Update: {
          created_at?: string
          ended_at?: string | null
          grade?: number
          id?: string
          match_type?: string
          mode?: string
          player1_id?: string | null
          player1_score?: number
          player2_id?: string | null
          player2_score?: number
          player3_id?: string | null
          player4_id?: string | null
          question_count?: number
          rank_voided?: boolean
          started_at?: string | null
          status?: string
          subject?: string | null
          team1_score?: number
          team2_score?: number
          winner_id?: string | null
          winner_team?: number | null
          words?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "ranked_matches_player1_id_fkey"
            columns: ["player1_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ranked_matches_player1_id_fkey"
            columns: ["player1_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ranked_matches_player2_id_fkey"
            columns: ["player2_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ranked_matches_player2_id_fkey"
            columns: ["player2_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ranked_matches_player3_id_fkey"
            columns: ["player3_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ranked_matches_player3_id_fkey"
            columns: ["player3_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ranked_matches_player4_id_fkey"
            columns: ["player4_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ranked_matches_player4_id_fkey"
            columns: ["player4_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ranked_matches_winner_id_fkey"
            columns: ["winner_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ranked_matches_winner_id_fkey"
            columns: ["winner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      redemption_codes: {
        Row: {
          code: string
          created_at: string
          expires_at: string | null
          id: string
          is_active: boolean
          max_uses: number | null
          reward_type: string
          reward_value: number
          uses_count: number
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          reward_type?: string
          reward_value?: number
          uses_count?: number
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          reward_type?: string
          reward_value?: number
          uses_count?: number
        }
        Relationships: []
      }
      reports: {
        Row: {
          created_at: string
          description: string | null
          id: string
          reason: string
          report_type: string
          reported_user_id: string
          reporter_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          reason: string
          report_type?: string
          reported_user_id: string
          reporter_id: string
          status?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          reason?: string
          report_type?: string
          reported_user_id?: string
          reporter_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "reports_reported_user_id_fkey"
            columns: ["reported_user_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_reported_user_id_fkey"
            columns: ["reported_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_reporter_id_fkey"
            columns: ["reporter_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_reporter_id_fkey"
            columns: ["reporter_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      review_reward_daily: {
        Row: {
          coins_claimed: number
          created_at: string
          profile_id: string
          reward_date: string
          words_correct: number
          words_total: number
        }
        ComputedFields: never
        Insert: {
          coins_claimed?: number
          created_at?: string
          profile_id: string
          reward_date: string
          words_correct?: number
          words_total?: number
        }
        Update: {
          coins_claimed?: number
          created_at?: string
          profile_id?: string
          reward_date?: string
          words_correct?: number
          words_total?: number
        }
        Relationships: [
          {
            foreignKeyName: "review_reward_daily_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "review_reward_daily_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      roguelike_questions: {
        Row: {
          answer: string
          created_at: string
          damage: number | null
          healing: number | null
          idx: number
          is_correct: boolean | null
          kind: string
          options: NonNullable<Json>
          prompt: string
          response: string | null
          run_id: string
          target: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          created_at?: string
          damage?: number | null
          healing?: number | null
          idx: number
          is_correct?: boolean | null
          kind: string
          options: NonNullable<Json>
          prompt: string
          response?: string | null
          run_id: string
          target: string
          updated_at?: string
        }
        Update: {
          answer?: string
          created_at?: string
          damage?: number | null
          healing?: number | null
          idx?: number
          is_correct?: boolean | null
          kind?: string
          options?: NonNullable<Json>
          prompt?: string
          response?: string | null
          run_id?: string
          target?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "roguelike_questions_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "roguelike_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      roguelike_rewards: {
        Row: {
          coins: number
          created_at: string
          day: string
          profile_id: string
          run_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          coins: number
          created_at?: string
          day: string
          profile_id: string
          run_id: string
          updated_at?: string
        }
        Update: {
          coins?: number
          created_at?: string
          day?: string
          profile_id?: string
          run_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "roguelike_rewards_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: true
            referencedRelation: "roguelike_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      roguelike_runs: {
        Row: {
          answered: number
          coins: number
          correct: number
          created_at: string
          elite_wins: number
          encounter_answered: number
          ends_at: string
          enemy_hp: number
          enemy_max: number
          event: string | null
          floor: number
          grade: number
          hp: number
          id: string
          max_hp: number
          node: string
          offers: NonNullable<Json>
          phase: string
          profile_id: string
          routes: NonNullable<Json>
          skills: NonNullable<Json>
          started_at: string
          streak: number
          updated_at: string
          version: number
          ward_used: boolean
        }
        ComputedFields: never
        Insert: {
          answered?: number
          coins?: number
          correct?: number
          created_at?: string
          elite_wins?: number
          encounter_answered?: number
          ends_at?: string
          enemy_hp?: number
          enemy_max?: number
          event?: string | null
          floor?: number
          grade: number
          hp?: number
          id?: string
          max_hp?: number
          node?: string
          offers?: NonNullable<Json>
          phase?: string
          profile_id: string
          routes?: NonNullable<Json>
          skills?: NonNullable<Json>
          started_at?: string
          streak?: number
          updated_at?: string
          version?: number
          ward_used?: boolean
        }
        Update: {
          answered?: number
          coins?: number
          correct?: number
          created_at?: string
          elite_wins?: number
          encounter_answered?: number
          ends_at?: string
          enemy_hp?: number
          enemy_max?: number
          event?: string | null
          floor?: number
          grade?: number
          hp?: number
          id?: string
          max_hp?: number
          node?: string
          offers?: NonNullable<Json>
          phase?: string
          profile_id?: string
          routes?: NonNullable<Json>
          skills?: NonNullable<Json>
          started_at?: string
          streak?: number
          updated_at?: string
          version?: number
          ward_used?: boolean
        }
        Relationships: []
      }
      science_learning_progress: {
        Row: {
          correct_count: number
          created_at: string
          id: string
          incorrect_count: number
          last_reviewed_at: string | null
          mastery_level: number
          profile_id: string
          updated_at: string
          word_id: string
        }
        ComputedFields: never
        Insert: {
          correct_count?: number
          created_at?: string
          id?: string
          incorrect_count?: number
          last_reviewed_at?: string | null
          mastery_level?: number
          profile_id: string
          updated_at?: string
          word_id: string
        }
        Update: {
          correct_count?: number
          created_at?: string
          id?: string
          incorrect_count?: number
          last_reviewed_at?: string | null
          mastery_level?: number
          profile_id?: string
          updated_at?: string
          word_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "science_learning_progress_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "science_learning_progress_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "science_learning_progress_word_id_fkey"
            columns: ["word_id"]
            isOneToOne: false
            referencedRelation: "science_words"
            referencedColumns: ["id"]
          },
        ]
      }
      science_words: {
        Row: {
          created_at: string
          definition: string | null
          example: string | null
          id: string
          meaning: string
          phonetic: string | null
          subject: string | null
          topic: string | null
          word: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          definition?: string | null
          example?: string | null
          id?: string
          meaning: string
          phonetic?: string | null
          subject?: string | null
          topic?: string | null
          word: string
        }
        Update: {
          created_at?: string
          definition?: string | null
          example?: string | null
          id?: string
          meaning?: string
          phonetic?: string | null
          subject?: string | null
          topic?: string | null
          word?: string
        }
        Relationships: []
      }
      season_events: {
        Row: {
          bonus_value: number
          created_at: string
          description: string | null
          end_time: string
          event_type: string
          icon: string
          id: string
          is_active: boolean
          name: string
          season_id: string
          start_time: string
        }
        ComputedFields: never
        Insert: {
          bonus_value?: number
          created_at?: string
          description?: string | null
          end_time: string
          event_type?: string
          icon?: string
          id?: string
          is_active?: boolean
          name: string
          season_id: string
          start_time: string
        }
        Update: {
          bonus_value?: number
          created_at?: string
          description?: string | null
          end_time?: string
          event_type?: string
          icon?: string
          id?: string
          is_active?: boolean
          name?: string
          season_id?: string
          start_time?: string
        }
        Relationships: [
          {
            foreignKeyName: "season_events_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      season_milestones: {
        Row: {
          created_at: string
          description: string | null
          icon: string
          id: string
          is_global: boolean
          name: string
          order_index: number
          reward_type: string
          reward_value: number
          season_id: string
          target_type: string
          target_value: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_global?: boolean
          name: string
          order_index?: number
          reward_type?: string
          reward_value?: number
          season_id: string
          target_type?: string
          target_value?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_global?: boolean
          name?: string
          order_index?: number
          reward_type?: string
          reward_value?: number
          season_id?: string
          target_type?: string
          target_value?: number
        }
        Relationships: [
          {
            foreignKeyName: "season_milestones_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      season_pass_items: {
        Row: {
          created_at: string
          description: string | null
          icon: string
          id: string
          is_premium: boolean
          level: number
          name: string
          reward_meta: Json | null
          reward_type: string
          reward_value: number
          season_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_premium?: boolean
          level?: number
          name?: string
          reward_meta?: Json | null
          reward_type?: string
          reward_value?: number
          season_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_premium?: boolean
          level?: number
          name?: string
          reward_meta?: Json | null
          reward_type?: string
          reward_value?: number
          season_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "season_pass_items_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      seasons: {
        Row: {
          bonus_multiplier: number | null
          created_at: string
          description: string | null
          end_date: string | null
          grade: number
          icon: string | null
          id: string
          is_active: boolean
          name: string
          primary_color: string | null
          secondary_color: string | null
          start_date: string | null
          theme: string | null
        }
        ComputedFields: never
        Insert: {
          bonus_multiplier?: number | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          grade?: number
          icon?: string | null
          id?: string
          is_active?: boolean
          name: string
          primary_color?: string | null
          secondary_color?: string | null
          start_date?: string | null
          theme?: string | null
        }
        Update: {
          bonus_multiplier?: number | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          grade?: number
          icon?: string | null
          id?: string
          is_active?: boolean
          name?: string
          primary_color?: string | null
          secondary_color?: string | null
          start_date?: string | null
          theme?: string | null
        }
        Relationships: []
      }
      tb_games: {
        Row: {
          ends_at: string
          game_no: number
          score_a: number | null
          score_b: number | null
          series_id: string
          started_at: string
          status: string
          time_a: number | null
          time_b: number | null
          winner_side: number | null
        }
        ComputedFields: never
        Insert: {
          ends_at?: string
          game_no: number
          score_a?: number | null
          score_b?: number | null
          series_id: string
          started_at?: string
          status?: string
          time_a?: number | null
          time_b?: number | null
          winner_side?: number | null
        }
        Update: {
          ends_at?: string
          game_no?: number
          score_a?: number | null
          score_b?: number | null
          series_id?: string
          started_at?: string
          status?: string
          time_a?: number | null
          time_b?: number | null
          winner_side?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "tb_games_series_id_fkey"
            columns: ["series_id"]
            isOneToOne: false
            referencedRelation: "tb_series"
            referencedColumns: ["id"]
          },
        ]
      }
      tb_player_games: {
        Row: {
          answered: number
          correct: number
          finished_at: string | null
          game_no: number
          series_id: string
          side: number
          slot: number
          total_ms: number
        }
        ComputedFields: never
        Insert: {
          answered?: number
          correct?: number
          finished_at?: string | null
          game_no: number
          series_id: string
          side: number
          slot: number
          total_ms?: number
        }
        Update: {
          answered?: number
          correct?: number
          finished_at?: string | null
          game_no?: number
          series_id?: string
          side?: number
          slot?: number
          total_ms?: number
        }
        Relationships: [
          {
            foreignKeyName: "tb_player_games_series_id_game_no_fkey"
            columns: ["series_id", "game_no"]
            isOneToOne: false
            referencedRelation: "tb_games"
            referencedColumns: ["series_id", "game_no"]
          },
        ]
      }
      tb_players: {
        Row: {
          avatar_url: string | null
          display_name: string
          profile_id: string
          series_id: string
          side: number
          slot: number
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          display_name: string
          profile_id: string
          series_id: string
          side: number
          slot: number
        }
        Update: {
          avatar_url?: string | null
          display_name?: string
          profile_id?: string
          series_id?: string
          side?: number
          slot?: number
        }
        Relationships: [
          {
            foreignKeyName: "tb_players_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tb_players_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tb_players_series_id_fkey"
            columns: ["series_id"]
            isOneToOne: false
            referencedRelation: "tb_series"
            referencedColumns: ["id"]
          },
        ]
      }
      tb_questions: {
        Row: {
          answer: string
          game_no: number
          idx: number
          issued_at: string
          options: NonNullable<Json>
          prompt: string
          qtype: string
          series_id: string
          side: number
          slot: number
        }
        ComputedFields: never
        Insert: {
          answer: string
          game_no: number
          idx: number
          issued_at?: string
          options: NonNullable<Json>
          prompt: string
          qtype?: string
          series_id: string
          side: number
          slot: number
        }
        Update: {
          answer?: string
          game_no?: number
          idx?: number
          issued_at?: string
          options?: NonNullable<Json>
          prompt?: string
          qtype?: string
          series_id?: string
          side?: number
          slot?: number
        }
        Relationships: [
          {
            foreignKeyName: "tb_questions_series_id_game_no_fkey"
            columns: ["series_id", "game_no"]
            isOneToOne: false
            referencedRelation: "tb_games"
            referencedColumns: ["series_id", "game_no"]
          },
        ]
      }
      tb_series: {
        Row: {
          break_ends_at: string | null
          created_at: string
          created_by: string | null
          current_game: number
          grade_key: number
          id: string
          kind: string
          name_a: string
          name_b: string
          status: string
          team_a: string | null
          team_b: string | null
          updated_at: string
          winner_side: number | null
          wins_a: number
          wins_b: number
        }
        ComputedFields: never
        Insert: {
          break_ends_at?: string | null
          created_at?: string
          created_by?: string | null
          current_game?: number
          grade_key?: number
          id?: string
          kind: string
          name_a: string
          name_b: string
          status?: string
          team_a?: string | null
          team_b?: string | null
          updated_at?: string
          winner_side?: number | null
          wins_a?: number
          wins_b?: number
        }
        Update: {
          break_ends_at?: string | null
          created_at?: string
          created_by?: string | null
          current_game?: number
          grade_key?: number
          id?: string
          kind?: string
          name_a?: string
          name_b?: string
          status?: string
          team_a?: string | null
          team_b?: string | null
          updated_at?: string
          winner_side?: number | null
          wins_a?: number
          wins_b?: number
        }
        Relationships: [
          {
            foreignKeyName: "tb_series_team_a_fkey"
            columns: ["team_a"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tb_series_team_b_fkey"
            columns: ["team_b"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      teacher_classes: {
        Row: {
          class_name: string
          created_at: string
          grade: number
          id: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          class_name: string
          created_at?: string
          grade?: number
          id?: string
          teacher_id: string
        }
        Update: {
          class_name?: string
          created_at?: string
          grade?: number
          id?: string
          teacher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "teacher_classes_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teacher_classes_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      team_boss_players: {
        Row: {
          answered: number
          coins: number
          correct: number
          created_at: string
          grade: number
          hp: number
          profile_id: string
          ready: boolean
          role: string
          run_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answered?: number
          coins?: number
          correct?: number
          created_at?: string
          grade: number
          hp?: number
          profile_id: string
          ready?: boolean
          role?: string
          run_id: string
          updated_at?: string
        }
        Update: {
          answered?: number
          coins?: number
          correct?: number
          created_at?: string
          grade?: number
          hp?: number
          profile_id?: string
          ready?: boolean
          role?: string
          run_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_boss_players_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_boss_players_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_boss_players_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "team_boss_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      team_boss_questions: {
        Row: {
          action: string | null
          answer: string | null
          created_at: string
          is_correct: boolean | null
          kind: string
          meaning: string
          options: NonNullable<Json>
          profile_id: string
          round: number
          run_id: string
          target_id: string | null
          updated_at: string
          word: string
        }
        ComputedFields: never
        Insert: {
          action?: string | null
          answer?: string | null
          created_at?: string
          is_correct?: boolean | null
          kind: string
          meaning: string
          options?: NonNullable<Json>
          profile_id: string
          round: number
          run_id: string
          target_id?: string | null
          updated_at?: string
          word: string
        }
        Update: {
          action?: string | null
          answer?: string | null
          created_at?: string
          is_correct?: boolean | null
          kind?: string
          meaning?: string
          options?: NonNullable<Json>
          profile_id?: string
          round?: number
          run_id?: string
          target_id?: string | null
          updated_at?: string
          word?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_boss_questions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_boss_questions_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_boss_questions_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "team_boss_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      team_boss_rewards: {
        Row: {
          coins: number
          created_at: string
          day: string
          profile_id: string
          run_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          coins: number
          created_at?: string
          day: string
          profile_id: string
          run_id: string
          updated_at?: string
        }
        Update: {
          coins?: number
          created_at?: string
          day?: string
          profile_id?: string
          run_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_boss_rewards_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_boss_rewards_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_boss_rewards_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "team_boss_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      team_boss_runs: {
        Row: {
          boss_hp: number
          boss_max: number
          created_at: string
          deadline: string
          ends_at: string | null
          host_id: string
          id: string
          log: NonNullable<Json>
          party_size: number
          phase: string
          round: number
          started_at: string | null
          team_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          boss_hp?: number
          boss_max?: number
          created_at?: string
          deadline?: string
          ends_at?: string | null
          host_id: string
          id?: string
          log?: NonNullable<Json>
          party_size?: number
          phase?: string
          round?: number
          started_at?: string | null
          team_id: string
          updated_at?: string
        }
        Update: {
          boss_hp?: number
          boss_max?: number
          created_at?: string
          deadline?: string
          ends_at?: string | null
          host_id?: string
          id?: string
          log?: NonNullable<Json>
          party_size?: number
          phase?: string
          round?: number
          started_at?: string | null
          team_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_boss_runs_host_id_fkey"
            columns: ["host_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_boss_runs_host_id_fkey"
            columns: ["host_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_boss_runs_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_challenge_rewards: {
        Row: {
          coins: number
          created_at: string
          id: string
          profile_id: string
          rank: number
          season_id: string
          team_id: string
        }
        ComputedFields: never
        Insert: {
          coins: number
          created_at?: string
          id?: string
          profile_id: string
          rank: number
          season_id: string
          team_id: string
        }
        Update: {
          coins?: number
          created_at?: string
          id?: string
          profile_id?: string
          rank?: number
          season_id?: string
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_challenge_rewards_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_challenge_rewards_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_challenge_rewards_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "team_challenge_seasons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_challenge_rewards_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_challenge_scores: {
        Row: {
          id: string
          last_updated: string
          points: number
          season_id: string
          team_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          last_updated?: string
          points?: number
          season_id: string
          team_id: string
        }
        Update: {
          id?: string
          last_updated?: string
          points?: number
          season_id?: string
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_challenge_scores_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "team_challenge_seasons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_challenge_scores_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_challenge_seasons: {
        Row: {
          created_at: string
          description: string | null
          ends_at: string
          finalized_at: string | null
          id: string
          name: string
          reward_tiers: number[]
          starts_at: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          ends_at: string
          finalized_at?: string | null
          id?: string
          name: string
          reward_tiers?: number[]
          starts_at: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          ends_at?: string
          finalized_at?: string | null
          id?: string
          name?: string
          reward_tiers?: number[]
          starts_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      team_join_requests: {
        Row: {
          created_at: string
          id: string
          profile_id: string
          status: string
          team_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          profile_id: string
          status?: string
          team_id: string
        }
        Update: {
          created_at?: string
          id?: string
          profile_id?: string
          status?: string
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_join_requests_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_members: {
        Row: {
          id: string
          joined_at: string
          profile_id: string
          role: string
          team_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          joined_at?: string
          profile_id: string
          role?: string
          team_id: string
        }
        Update: {
          id?: string
          joined_at?: string
          profile_id?: string
          role?: string
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_members_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      teams: {
        Row: {
          avatar_url: string | null
          captain_id: string
          created_at: string
          description: string | null
          id: string
          max_members: number
          name: string
          total_wins: number
          total_xp: number
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          captain_id: string
          created_at?: string
          description?: string | null
          id?: string
          max_members?: number
          name: string
          total_wins?: number
          total_xp?: number
        }
        Update: {
          avatar_url?: string | null
          captain_id?: string
          created_at?: string
          description?: string | null
          id?: string
          max_members?: number
          name?: string
          total_wins?: number
          total_xp?: number
        }
        Relationships: []
      }
      user_badges: {
        Row: {
          badge_id: string
          earned_at: string
          equipped_slot: number | null
          id: string
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          badge_id: string
          earned_at?: string
          equipped_slot?: number | null
          id?: string
          profile_id: string
        }
        Update: {
          badge_id?: string
          earned_at?: string
          equipped_slot?: number | null
          id?: string
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_badges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_badges_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_badges_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_kill_sound_packs: {
        Row: {
          acquired_at: string
          pack_id: string
          profile_id: string
        }
        ComputedFields: never
        Insert: {
          acquired_at?: string
          pack_id: string
          profile_id: string
        }
        Update: {
          acquired_at?: string
          pack_id?: string
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_kill_sound_packs_pack_id_fkey"
            columns: ["pack_id"]
            isOneToOne: false
            referencedRelation: "kill_sound_packs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_kill_sound_packs_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_kill_sound_packs_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_name_cards: {
        Row: {
          earned_at: string
          id: string
          is_equipped: boolean
          name_card_id: string
          profile_id: string
          rank_position: number | null
        }
        ComputedFields: never
        Insert: {
          earned_at?: string
          id?: string
          is_equipped?: boolean
          name_card_id: string
          profile_id: string
          rank_position?: number | null
        }
        Update: {
          earned_at?: string
          id?: string
          is_equipped?: boolean
          name_card_id?: string
          profile_id?: string
          rank_position?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "user_name_cards_name_card_id_fkey"
            columns: ["name_card_id"]
            isOneToOne: false
            referencedRelation: "name_cards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_name_cards_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_name_cards_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_pass_rewards: {
        Row: {
          claimed_at: string
          id: string
          profile_id: string
          season_pass_item_id: string
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string
          id?: string
          profile_id: string
          season_pass_item_id: string
        }
        Update: {
          claimed_at?: string
          id?: string
          profile_id?: string
          season_pass_item_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_pass_rewards_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_pass_rewards_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_pass_rewards_season_pass_item_id_fkey"
            columns: ["season_pass_item_id"]
            isOneToOne: false
            referencedRelation: "season_pass_items"
            referencedColumns: ["id"]
          },
        ]
      }
      user_quest_progress: {
        Row: {
          claimed: boolean
          completed: boolean
          created_at: string
          id: string
          profile_id: string
          progress: number
          quest_date: string
          quest_id: string
        }
        ComputedFields: never
        Insert: {
          claimed?: boolean
          completed?: boolean
          created_at?: string
          id?: string
          profile_id: string
          progress?: number
          quest_date?: string
          quest_id: string
        }
        Update: {
          claimed?: boolean
          completed?: boolean
          created_at?: string
          id?: string
          profile_id?: string
          progress?: number
          quest_date?: string
          quest_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_quest_progress_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_quest_progress_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_quest_progress_quest_id_fkey"
            columns: ["quest_id"]
            isOneToOne: false
            referencedRelation: "daily_quests"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_season_milestones: {
        Row: {
          claimed: boolean
          claimed_at: string | null
          completed: boolean
          completed_at: string | null
          created_at: string
          id: string
          milestone_id: string
          profile_id: string
          progress: number
        }
        ComputedFields: never
        Insert: {
          claimed?: boolean
          claimed_at?: string | null
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          milestone_id: string
          profile_id: string
          progress?: number
        }
        Update: {
          claimed?: boolean
          claimed_at?: string | null
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          milestone_id?: string
          profile_id?: string
          progress?: number
        }
        Relationships: [
          {
            foreignKeyName: "user_season_milestones_milestone_id_fkey"
            columns: ["milestone_id"]
            isOneToOne: false
            referencedRelation: "season_milestones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_season_milestones_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_season_milestones_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_season_pass: {
        Row: {
          created_at: string
          current_level: number
          current_xp: number
          id: string
          is_premium: boolean
          profile_id: string
          purchased_at: string | null
          season_id: string
          xp_to_next_level: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_level?: number
          current_xp?: number
          id?: string
          is_premium?: boolean
          profile_id: string
          purchased_at?: string | null
          season_id: string
          xp_to_next_level?: number
        }
        Update: {
          created_at?: string
          current_level?: number
          current_xp?: number
          id?: string
          is_premium?: boolean
          profile_id?: string
          purchased_at?: string | null
          season_id?: string
          xp_to_next_level?: number
        }
        Relationships: [
          {
            foreignKeyName: "user_season_pass_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_season_pass_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_season_pass_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      username_requests: {
        Row: {
          created_at: string
          id: string
          new_username: string
          old_username: string
          profile_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          new_username: string
          old_username: string
          profile_id: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          new_username?: string
          old_username?: string
          profile_id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "username_requests_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "username_requests_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      weekly_leaderboard_rewards: {
        Row: {
          category: string
          coins: number
          created_at: string
          id: string
          profile_id: string
          rank_position: number
          week_start: string
          xp: number
        }
        ComputedFields: never
        Insert: {
          category: string
          coins?: number
          created_at?: string
          id?: string
          profile_id: string
          rank_position: number
          week_start: string
          xp?: number
        }
        Update: {
          category?: string
          coins?: number
          created_at?: string
          id?: string
          profile_id?: string
          rank_position?: number
          week_start?: string
          xp?: number
        }
        Relationships: [
          {
            foreignKeyName: "weekly_leaderboard_rewards_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "player_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "weekly_leaderboard_rewards_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      word_syllables: {
        Row: {
          created_at: string
          syllables: string
          word: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          syllables: string
          word: string
        }
        Update: {
          created_at?: string
          syllables?: string
          word?: string
        }
        Relationships: []
      }
      words: {
        Row: {
          created_at: string
          example: string | null
          grade: number
          id: string
          meaning: string
          phonetic: string | null
          unit: number | null
          word: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          example?: string | null
          grade?: number
          id?: string
          meaning: string
          phonetic?: string | null
          unit?: number | null
          word: string
        }
        Update: {
          created_at?: string
          example?: string | null
          grade?: number
          id?: string
          meaning?: string
          phonetic?: string | null
          unit?: number | null
          word?: string
        }
        Relationships: []
      }
    }
    Views: {
      player_profiles: {
        Row: {
          active_kill_sound_pack_id: string | null
          avatar_url: string | null
          background_type: string | null
          background_value: string | null
          bot_wins: number | null
          elo_free: number | null
          elo_rating: number | null
          free_match_losses: number | null
          free_match_wins: number | null
          grade: number | null
          id: string | null
          level: number | null
          lobby_card_image: string | null
          losses: number | null
          max_combo: number | null
          perfect_clears: number | null
          rank_points: number | null
          rank_stars: number | null
          rank_tier: string | null
          ranked_wins: number | null
          streak: number | null
          total_xp: number | null
          username: string | null
          wins: number | null
        }
        ComputedFields: never
        Insert: {
          active_kill_sound_pack_id?: string | null
          avatar_url?: string | null
          background_type?: string | null
          background_value?: string | null
          bot_wins?: number | null
          elo_free?: number | null
          elo_rating?: number | null
          free_match_losses?: number | null
          free_match_wins?: number | null
          grade?: number | null
          id?: string | null
          level?: number | null
          lobby_card_image?: string | null
          losses?: number | null
          max_combo?: number | null
          perfect_clears?: number | null
          rank_points?: number | null
          rank_stars?: number | null
          rank_tier?: string | null
          ranked_wins?: number | null
          streak?: number | null
          total_xp?: number | null
          username?: string | null
          wins?: number | null
        }
        Update: {
          active_kill_sound_pack_id?: string | null
          avatar_url?: string | null
          background_type?: string | null
          background_value?: string | null
          bot_wins?: number | null
          elo_free?: number | null
          elo_rating?: number | null
          free_match_losses?: number | null
          free_match_wins?: number | null
          grade?: number | null
          id?: string | null
          level?: number | null
          lobby_card_image?: string | null
          losses?: number | null
          max_combo?: number | null
          perfect_clears?: number | null
          rank_points?: number | null
          rank_stars?: number | null
          rank_tier?: string | null
          ranked_wins?: number | null
          streak?: number | null
          total_xp?: number | null
          username?: string | null
          wins?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_active_kill_sound_pack_id_fkey"
            columns: ["active_kill_sound_pack_id"]
            isOneToOne: false
            referencedRelation: "kill_sound_packs"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      accept_battle_invite:
        | { Args: { p_invite_id: string }; Returns: string }
        | {
            Args: { p_invite_id: string; p_profile_id: string }
            Returns: string
          }
      add_season_pass_xp: {
        Args: { p_profile_id: string; p_xp: number }
        Returns: undefined
      }
      admin_dac_review_decide: {
        Args: { p_case_id: string; p_decision: string; p_note: string }
        Returns: Json
      }
      admin_dac_review_detail: { Args: { p_case_id: string }; Returns: Json }
      admin_dac_review_list: {
        Args: { p_offset?: number; p_search?: string; p_status?: string }
        Returns: Json
      }
      admin_dac_risk: {
        Args: { p_days?: number }
        Returns: {
          flags: number
          high_flags: number
          last_at: string
          profile_id: string
          score: number
          server_flags: number
          top_reason: string
          username: string
        }[]
      }
      admin_dac_timing_twins: {
        Args: { p_days?: number }
        Returns: {
          mean_ms: number
          name_a: string
          name_b: string
          player_a: string
          player_b: string
          shared_buckets: number
        }[]
      }
      admin_grant_coins: {
        Args: { p_amount: number; p_profile_id: string }
        Returns: Json
      }
      admin_grant_collectible: {
        Args: { p_item_id: string; p_kind: string; p_profile_id: string }
        Returns: Json
      }
      admin_grant_lottery_ticket: {
        Args: { p_count?: number; p_profile_id: string }
        Returns: Json
      }
      admin_grant_water_coupon: {
        Args: { p_count?: number; p_profile_id: string }
        Returns: Json
      }
      award_badges_for_profile: { Args: { p_id: string }; Returns: number }
      battle_clean_answer: { Args: { p_text: string }; Returns: string }
      battle_spelling_correct: {
        Args: { p_answer: string; p_target: string }
        Returns: boolean
      }
      bot_battle_action: {
        Args: {
          p_action: string
          p_answer?: string
          p_difficulty?: string
          p_index?: number
          p_meta?: Json
          p_profile_id: string
          p_reason?: string
          p_session_id: string
        }
        Returns: Json
      }
      bot_coin_reward: {
        Args: {
          p_at?: string
          p_difficulty: string
          p_first_win: boolean
          p_outcome: string
          p_perfect: boolean
        }
        Returns: Json
      }
      bump_bot_win: { Args: { p_id: string }; Returns: undefined }
      bump_lifetime_coins: {
        Args: { p_amount: number; p_id: string }
        Returns: undefined
      }
      bump_perfect_clear: { Args: { p_id: string }; Returns: undefined }
      bump_ranked_win: { Args: { p_id: string }; Returns: undefined }
      champions_lottery_policy: { Args: { p_at?: string }; Returns: Json }
      champions_lottery_tier: {
        Args: {
          p_at?: string
          p_draws: number
          p_owned: boolean
          p_roll: number
        }
        Returns: string
      }
      checkin_coin_reward: {
        Args: { p_at?: string; p_streak: number }
        Returns: number
      }
      choose_backpack_reward: {
        Args: { p_choice: string; p_item_id: string }
        Returns: Json
      }
      claim_match_completion: {
        Args: {
          p_match_id: string
          p_score1: number
          p_score2: number
          p_winner_id: string
          p_winner_team: number
        }
        Returns: Json
      }
      claim_priority_weekly: { Args: Record<PropertyKey, never>; Returns: Json }
      claim_reaver_event: { Args: Record<PropertyKey, never>; Returns: Json }
      claim_review_reward: {
        Args: { p_correct: number; p_total: number }
        Returns: Json
      }
      complete_empty_match: {
        Args: { p_forfeiter_id?: string; p_match_id: string }
        Returns: Json
      }
      create_team: {
        Args: { p_description?: string; p_name: string }
        Returns: {
          avatar_url: string | null
          captain_id: string
          created_at: string
          description: string | null
          id: string
          max_members: number
          name: string
          total_wins: number
          total_xp: number
        }
        SetofOptions: {
          from: "*"
          to: "teams"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      dac_flag: {
        Args: {
          p_meta?: Json
          p_profile_id: string
          p_reason: string
          p_severity?: string
          p_source: string
        }
        Returns: undefined
      }
      disband_team: { Args: { p_team_id: string }; Returns: Json }
      equip_sound_pack: { Args: { p_pack_id: string }; Returns: Json }
      find_match: {
        Args: {
          _elo_rating: number
          _grade: number
          _match_type: string
          _profile_id: string
          _subject?: string
        }
        Returns: string
      }
      find_match_2v2: {
        Args: {
          _elo_rating: number
          _grade: number
          _party_id?: string
          _profile_id: string
          _subject?: string
        }
        Returns: string
      }
      find_match_2v2_human_legacy: {
        Args: {
          _elo_rating: number
          _grade: number
          _party_id?: string
          _profile_id: string
          _subject?: string
        }
        Returns: string
      }
      find_match_human_legacy: {
        Args: {
          _elo_rating: number
          _grade: number
          _match_type: string
          _profile_id: string
          _subject?: string
        }
        Returns: string
      }
      gacha_draw: { Args: { p_count: number }; Returns: Json }
      get_hs_grade_challenge: {
        Args: Record<PropertyKey, never>
        Returns: {
          composite_score: number
          grade: number
          member_count: number
          total_answered: number
          total_correct: number
          total_levels_completed: number
          total_xp: number
        }[]
      }
      get_lottery_state: { Args: { p_pool_id?: string }; Returns: Json }
      glory_crown_draw: { Args: { p_item_id: string }; Returns: Json }
      glory_crown_policy: { Args: Record<PropertyKey, never>; Returns: Json }
      glory_crown_tier: {
        Args: {
          p_leg_left: boolean
          p_main_left: boolean
          p_myth_left: boolean
          p_roll: number
          p_since_leg: number
          p_since_main: number
          p_since_myth: number
          p_since_sub: number
          p_sub_left: boolean
        }
        Returns: string
      }
      grant_special_badge: {
        Args: { p_id: string; p_name: string }
        Returns: boolean
      }
      handle_team_join_request: {
        Args: { _accept: boolean; _request_id: string }
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      hw_active: { Args: Record<PropertyKey, never>; Returns: boolean }
      hw_answer: {
        Args: { p_answer: string; p_index: number; p_match: string }
        Returns: Json
      }
      hw_cancel: { Args: Record<PropertyKey, never>; Returns: Json }
      hw_create_match: {
        Args: { p_grade: number; p_humans: string[]; p_mode: string }
        Returns: string
      }
      hw_issue: {
        Args: {
          p_grade: number
          p_idx: number
          p_match: string
          p_slot: number
        }
        Returns: undefined
      }
      hw_items: { Args: Record<PropertyKey, never>; Returns: string[] }
      hw_join: { Args: { p_mode: string }; Returns: Json }
      hw_me: { Args: Record<PropertyKey, never>; Returns: string }
      hw_my_match: { Args: { p_pid: string }; Returns: string }
      hw_poll: { Args: Record<PropertyKey, never>; Returns: Json }
      hw_state: { Args: { p_match: string }; Returns: Json }
      hw_tick: { Args: { p_match: string }; Returns: undefined }
      hw_try_match: { Args: { p_pid: string }; Returns: string }
      hw_use_item: {
        Args: { p_item: string; p_match: string; p_target: number }
        Returns: Json
      }
      increment_team_challenge_score_for_profile: {
        Args: { p_profile_id: string }
        Returns: undefined
      }
      leaderboard_admin_profile_ids: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      leaderboard_excluded_ids: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      leaderboard_xp_excluded_ids: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      leave_team: { Args: { p_team_id: string }; Returns: Json }
      lottery_ticket_quote: {
        Args: { p_coins: number; p_discounted: boolean; p_used: number }
        Returns: Json
      }
      match_listening_word: {
        Args: {
          p_match_id: string
          p_profile_id: string
          p_question_index: number
        }
        Returns: string
      }
      match_next_question: {
        Args: { p_match_id: string; p_profile_id: string }
        Returns: Json
      }
      match_next_question_v2: {
        Args: { p_match_id: string; p_mixed: boolean; p_profile_id: string }
        Returns: Json
      }
      match_submit_question: {
        Args: {
          p_answer: string
          p_match_id: string
          p_profile_id: string
          p_question_index: number
        }
        Returns: Json
      }
      matchmaking_action: {
        Args: {
          p_cancel?: boolean
          p_mode: string
          p_party_id: string
          p_profile_id: string
          p_request_id: string
          p_subject: string
          p_type: string
        }
        Returns: Json
      }
      my_team_ids: { Args: Record<PropertyKey, never>; Returns: string[] }
      orax_beats_draw: { Args: { p_item_id: string }; Returns: Json }
      orax_beats_policy: { Args: Record<PropertyKey, never>; Returns: Json }
      orax_beats_tier: {
        Args: {
          p_main_left: boolean
          p_roll: number
          p_since_main: number
          p_since_sub: number
          p_sub_left: boolean
        }
        Returns: string
      }
      purchase_booster: { Args: { p_type: string }; Returns: Json }
      purchase_lottery_ticket: {
        Args: { p_discounted: boolean; p_pool_id: string }
        Returns: Json
      }
      purchase_priority: { Args: Record<PropertyKey, never>; Returns: Json }
      purchase_sound_pack: { Args: { p_pack_id: string }; Returns: Json }
      random_bot_cosmetics: { Args: Record<PropertyKey, never>; Returns: Json }
      reaver_event_status: { Args: Record<PropertyKey, never>; Returns: Json }
      record_daily_login: { Args: Record<PropertyKey, never>; Returns: Json }
      redeem_code: {
        Args: { p_code: string; p_user_id: string }
        Returns: Json
      }
      report_dac_evidence: {
        Args: { p_kind: string; p_meta: Json }
        Returns: undefined
      }
      report_tab_switch: {
        Args: { p_count: number; p_mode: string }
        Returns: undefined
      }
      request_team_join: { Args: { p_team_id: string }; Returns: Json }
      request_username_change: { Args: { p_new: string }; Returns: Json }
      restore_daily_energy: {
        Args: Record<PropertyKey, never>
        Returns: {
          ace_reach_count: number
          active_kill_sound_pack_id: string | null
          avatar_url: string | null
          background_type: string | null
          background_value: string | null
          ban_reason: string | null
          banned_until: string | null
          bot_wins: number
          class: string | null
          coins: number
          created_at: string
          elo_free: number
          elo_rating: number
          energy: number
          free_match_losses: number
          free_match_wins: number
          grade: number
          grade_selected_at: string | null
          id: string
          is_priority: boolean
          last_energy_restore: string | null
          last_login_date: string | null
          leaderboard_appearances: number
          level: number
          lifetime_coins_earned: number
          lobby_card_image: string | null
          losses: number
          max_combo: number
          max_energy: number
          perfect_clears: number
          priority_last_claim: string | null
          priority_since: string | null
          rank_points: number
          rank_stars: number
          rank_tier: string
          ranked_wins: number
          streak: number
          total_login_days: number
          total_xp: number
          updated_at: string
          user_id: string
          username: string
          wins: number
          xp: number
          xp_to_next_level: number
        }
        SetofOptions: {
          from: "*"
          to: "profiles"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      review_username_request: {
        Args: { p_approve: boolean; p_request_id: string }
        Returns: Json
      }
      rogue_action: {
        Args: {
          p_action: string
          p_choice?: string
          p_index?: number
          p_run?: string
          p_version?: number
        }
        Returns: Json
      }
      rogue_audio_target: {
        Args: { p_index: number; p_profile: string; p_run: string }
        Returns: string
      }
      rogue_issue: { Args: { p_run: string }; Returns: undefined }
      rogue_settle: {
        Args: { p_phase: string; p_run: string }
        Returns: undefined
      }
      rogue_view: { Args: { p_run: string }; Returns: Json }
      settle_fallback_rank: {
        Args: { p_forfeiter?: string; p_match: string; p_winner: number }
        Returns: Json
      }
      tb_answer: {
        Args: { p_answer: string; p_index: number; p_series: string }
        Returns: Json
      }
      tb_create_series: {
        Args: {
          p_a: string[]
          p_b: string[]
          p_grade?: number
          p_kind: string
          p_name_a: string
          p_name_b: string
          p_team_a?: string
          p_team_b?: string
        }
        Returns: Json
      }
      tb_issue: {
        Args: {
          p_game: number
          p_grade: number
          p_idx: number
          p_series: string
          p_side: number
          p_slot: number
        }
        Returns: undefined
      }
      tb_me: { Args: Record<PropertyKey, never>; Returns: string }
      tb_my_series: { Args: Record<PropertyKey, never>; Returns: string }
      tb_open_series: { Args: Record<PropertyKey, never>; Returns: Json }
      tb_resume: { Args: { p_series: string }; Returns: Json }
      tb_spectate: { Args: { p_series: string; p_slot: number }; Returns: Json }
      tb_start_game: {
        Args: { p_game: number; p_grade: number; p_series: string }
        Returns: undefined
      }
      tb_start_series: { Args: { p_series: string }; Returns: Json }
      tb_state: { Args: { p_series: string }; Returns: Json }
      tb_tick: { Args: { p_series: string }; Returns: undefined }
      teacher_student_profiles: {
        Args: { p_class: string; p_grade: number }
        Returns: {
          class: string
          coins: number
          grade: number
          id: string
          level: number
          losses: number
          streak: number
          total_xp: number
          username: string
          wins: number
        }[]
      }
      team_boss_action: {
        Args: {
          p_action?: string
          p_choice?: string
          p_round?: number
          p_run?: string
          p_target?: string
        }
        Returns: Json
      }
      team_boss_dispatch: {
        Args: {
          p_action?: string
          p_choice?: string
          p_profile: string
          p_round?: number
          p_run?: string
          p_target?: string
        }
        Returns: Json
      }
      team_boss_issue: { Args: { p_run: string }; Returns: undefined }
      team_boss_settle: {
        Args: { p_phase: string; p_run: string }
        Returns: undefined
      }
      team_boss_tick: { Args: { p_run: string }; Returns: undefined }
      team_boss_view: {
        Args: { p_profile: string; p_run: string }
        Returns: Json
      }
      team_public_stats: {
        Args: { p_team_ids: string[] }
        Returns: {
          member_count: number
          team_id: string
          total_wins: number
          total_xp: number
        }[]
      }
      tick_match_bots: {
        Args: {
          p_finish?: boolean
          p_forfeit?: boolean
          p_match_id: string
          p_profile_id: string
        }
        Returns: Json
      }
      use_backpack_item: { Args: { p_item_id: string }; Returns: Json }
      use_backpack_item_legacy: { Args: { p_item_id: string }; Returns: Json }
      void_dac_match_rank: {
        Args: { p_match_id: string; p_profile_id: string; p_reason: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "teacher" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "teacher", "user"],
    },
  },
} as const
